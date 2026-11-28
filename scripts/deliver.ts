/**
 * `bun run deliver <id> [--to <dir>]`: the last mechanical step of the hand-off.
 * Writes `out/<id>/<id>.srt` (2–4 words per cue, from voice.json), then lists the
 * hand-off set and says what is missing. With `--to`, copies the set there as
 * `shorts-kit-<id>.{mp4,cover.jpg,srt,caption.txt,pinned-comment.txt}`.
 * The caption and pinned comment are written by the agent (sk-handoff), not here.
 */
import {copyFileSync, existsSync, readFileSync, writeFileSync} from "node:fs";
import {join, resolve} from "node:path";
import {ensureDir, flag, outDir, videoArg, videoDir} from "./lib/paths";

const WORDS_PER_CUE = 4;
const id = videoArg("bun run deliver <id> [--to <dir>]");
const out = outDir(id);
const voiceFile = join(videoDir(id), "voice.json");
// HyperFrames videos (hf/<id>/) have no voice.json: they carry their own captions, so no .srt.
const v = existsSync(voiceFile)
  ? (JSON.parse(readFileSync(voiceFile, "utf8")) as {lines: {start: number; end: number}[]; words: {text: string; start: number; end?: number}[]})
  : {lines: [], words: []};

const ts = (t: number) => {
  let ms = Math.round(t * 1000);
  const h = Math.floor(ms / 3_600_000);
  ms -= h * 3_600_000;
  const m = Math.floor(ms / 60_000);
  ms -= m * 60_000;
  const s = Math.floor(ms / 1000);
  ms -= s * 1000;
  const z = (n: number, w = 2) => String(n).padStart(w, "0");
  return `${z(h)}:${z(m)}:${z(s)},${z(ms, 3)}`;
};
const cues: string[] = [];
for (const l of v.lines) {
  const ws = v.words.filter((w) => w.start >= l.start - 0.01 && w.start < l.end);
  for (let i = 0; i < ws.length; i += WORDS_PER_CUE) {
    const c = ws.slice(i, i + WORDS_PER_CUE);
    const last = c[c.length - 1];
    cues.push(`${cues.length + 1}\n${ts(c[0].start)} --> ${ts(last.end ?? last.start + 0.35)}\n${c.map((w) => w.text).join(" ")}\n`);
  }
}
if (cues.length) {
  writeFileSync(join(out, `${id}.srt`), cues.join("\n"));
  console.log(`+ out/${id}/${id}.srt  ${cues.length} cues`);
}

const set: [string, string][] = [
  [`${id}-upload.mp4`, "mp4"],
  [`${id}-cover.jpg`, "cover.jpg"],
  ...(v.words.length ? ([[`${id}.srt`, "srt"]] as [string, string][]) : []),
  ["caption.txt", "caption.txt"],
  ["pinned-comment.txt", "pinned-comment.txt"],
];
const missing = set.filter(([f]) => !existsSync(join(out, f))).map(([f]) => f);
if (missing.length) console.log(`! missing in out/${id}/: ${missing.join(", ")}`);

const to = flag("to");
if (typeof to === "string") {
  const dir = ensureDir(resolve(to));
  for (const [f, ext] of set) if (existsSync(join(out, f))) copyFileSync(join(out, f), join(dir, `shorts-kit-${id}.${ext}`));
  console.log(`+ copied ${set.length - missing.length} files to ${dir}`);
}
