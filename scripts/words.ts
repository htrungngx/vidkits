/**
 * `bun run words <id>`: the voice's word timings, one compact line per scene, for
 * anchoring shots and SFX to words (§12a). Times are seconds from the scene start,
 * the same clock `wordFrame()` uses inside a scene; the frame range is absolute.
 *
 *   hook [0–147] Every@0.0 time@0.3 …
 */
import {existsSync, readFileSync} from "node:fs";
import {join} from "node:path";
import {die, videoArg, videoDir, videoFps} from "./lib/paths";

const id = videoArg("bun run words <id>");
const FPS = videoFps(id);
const file = join(videoDir(id), "voice.json");
if (!existsSync(file)) die(`no voice.json yet: run \`bun run tts ${id}\``);
const v = JSON.parse(readFileSync(file, "utf8")) as {
  estimated?: boolean;
  scenes: {id: string; start: number; end: number}[];
  words: {text: string; start: number}[];
};
if (v.estimated) console.log("! voice.json is an estimate (no audio yet): times are not real");
for (const s of v.scenes) {
  const ws = v.words.filter((w) => w.start >= s.start - 0.01 && w.start < s.end);
  console.log(`${s.id} [${Math.round(s.start * FPS)}–${Math.round(s.end * FPS)}] ${ws.map((w) => `${w.text}@${(w.start - s.start).toFixed(1)}`).join(" ")}`);
}
