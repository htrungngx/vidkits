/**
 * `bun run sheet <id> [frames…]`: render stills and tile them into one contact
 * sheet, `out/<id>/sheet.png`, so a whole video can be reviewed in one image (§7).
 * With no frames it picks, per scene, a frame just after it starts and one at its
 * middle, plus a frame inside the outro hold.
 *
 *   bun run sheet my-video            # automatic frames
 *   bun run sheet my-video 0 120 450  # these frames
 */
import {existsSync, readFileSync} from "node:fs";
import {join} from "node:path";
import {die, outDir, p, videoArg, videoDir, videoFps} from "./lib/paths";

const COLS = 6;
const id = videoArg("bun run sheet <id> [frames…]");
const FPS = videoFps(id);
const given = process.argv.slice(2).filter((a) => /^\d+$/.test(a)).map(Number);

let frames = given;
if (!frames.length) {
  const v = JSON.parse(readFileSync(join(videoDir(id), "voice.json"), "utf8")) as {duration: number; scenes: {start: number; end: number}[]};
  for (const s of v.scenes) {
    const a = Math.round(s.start * FPS);
    const b = Math.round(s.end * FPS);
    frames.push(a + 15, Math.round((a + b) / 2));
  }
  frames.push(Math.round(v.duration * FPS) + 45);
}
frames = [...new Set(frames)].sort((x, y) => x - y);

for (const f of frames) {
  const r = Bun.spawnSync(["bun", p("scripts/remotion.ts"), "still", id, `--frame=${f}`], {stdout: "pipe", stderr: "pipe"});
  if (r.exitCode !== 0) die(`still ${f} failed:\n${r.stderr.toString().trim().split("\n").slice(-5).join("\n")}`);
}

const out = outDir(id);
const files = frames.map((f) => join(out, `still-${f}.png`));
const missing = files.filter((f) => !existsSync(f));
if (missing.length) die(`stills missing: ${missing.join(", ")}`);

// One cell per still; xstack fills the gap after a short last row with black.
const cells = files;
const scale = cells.map((_, i) => `[${i}]scale=216:384[s${i}]`).join(";");
const layout = cells.map((_, i) => `${(i % COLS) * 216}_${Math.floor(i / COLS) * 384}`).join("|");
const graph = `${scale};${cells.map((_, i) => `[s${i}]`).join("")}xstack=inputs=${cells.length}:layout=${layout}:fill=black`;
const sheet = join(out, "sheet.png");
const ff = Bun.spawnSync(["ffmpeg", "-v", "error", "-y", ...cells.flatMap((f) => ["-i", f]), "-filter_complex", graph, sheet], {stdout: "pipe", stderr: "pipe"});
if (ff.exitCode !== 0) die(`ffmpeg: ${ff.stderr.toString().trim()}`);
console.log(`+ out/${id}/sheet.png  ${frames.length} frames: ${frames.join(" ")}  (open it and look, §7)`);
