/**
 * `bun run hf <cmd> [<id>]`: HyperFrames as vidkits' second engine (HTML → MP4).
 * Projects live in `hf/<id>/`; renders land in `out/<id>/<id>.mp4`, so
 * `bun run normalize|encode|cover|deliver <id>` finish them like any video.
 *
 *   hf new <id> [--video f] [--audio f] [--landscape]   scaffold hf/<id>/ (portrait by default)
 *   hf preview <id>                                     live preview in the browser
 *   hf check <id>                                       HyperFrames lint (JSON)
 *   hf render <id>                                      → out/<id>/<id>.mp4
 *   hf cover <id>                                       compositions/cover.html → out/<id>/<id>-cover.png/.jpg
 *   hf skills                                           update the pinned HyperFrames skills (project-local)
 *
 * The CLI runs through the skill's own launcher, pinned to HF_CLI. Telemetry is
 * off: DO_NOT_TRACK=1 is set here and in the Flox environment.
 */
import {cpSync, existsSync, lstatSync, readdirSync, readFileSync, rmSync, writeFileSync} from "node:fs";
import {homedir} from "node:os";
import {join} from "node:path";
import {PALETTES} from "../src/shared/palettes";
import {die, ensureDir, flag, ID_RE, outDir, p} from "./lib/paths";

const HF_CLI = "0.9.104";
const SKILLS = ["hyperframes", "hyperframes-cli", "hyperframes-registry", "media-use", "reverse-any-video", "style-sampling"];
const LAUNCHER = p(".claude/skills/hyperframes/scripts/plugin-cli.mjs");
const env = {...process.env, DO_NOT_TRACK: "1", HYPERFRAMES_SKIP_SKILLS: "1"};

const [cmd, id] = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const hfDir = (x: string) => p("hf", x);

const cli = (args: string[], cwd = p()) => {
  if (!existsSync(LAUNCHER)) die("HyperFrames skills missing: run `bun run hf skills`");
  const r = Bun.spawnSync(["node", LAUNCHER, "--cli-version", HF_CLI, ...args], {cwd, env, stdout: "inherit", stderr: "inherit", stdin: "inherit"});
  if (r.exitCode !== 0) die(`hyperframes ${args[0]} exited ${r.exitCode}`);
};
const needId = () => {
  if (!id || !ID_RE.test(id)) die(`usage: bun run hf ${cmd} <id> (lowercase-kebab id)`);
  return id!;
};

/** §6: the next palette in the rotation, counted over Remotion and HyperFrames videos. */
const nextPalette = () => {
  const rotation = JSON.parse(readFileSync(p("docs/soul/thresholds.json"), "utf8")).paletteRotation.value as string[];
  const named = (dir: string, file: string) =>
    existsSync(p(dir)) ? readdirSync(p(dir)).filter((d) => !d.startsWith("_") && existsSync(p(dir, d, file)) && JSON.parse(readFileSync(p(dir, d, file), "utf8")).palette).length : 0;
  return rotation[(named("src/videos", "video.json") + named("hf", "vidkits.json")) % rotation.length];
};

if (cmd === "skills") {
  // The installer writes to the user's global skill folders; move the HyperFrames set into this project.
  cli(["skills", "update"]);
  for (const s of SKILLS) {
    const global = join(homedir(), ".claude/skills", s);
    if (existsSync(global)) {
      rmSync(p(".claude/skills", s), {recursive: true, force: true});
      cpSync(global, p(".claude/skills", s), {recursive: true});
    }
    for (const d of [".claude/skills", ".agents/skills", ".cursor/skills", ".gemini/skills"]) {
      const g = join(homedir(), d, s);
      if (existsSync(g) || (() => { try { return lstatSync(g).isSymbolicLink(); } catch { return false; } })()) rmSync(g, {recursive: true, force: true});
    }
  }
  console.log(`+ HyperFrames skills (CLI ${HF_CLI}) in .claude/skills/, global copies removed`);
} else if (cmd === "new") {
  const vid = needId();
  if (existsSync(hfDir(vid)) || existsSync(p("src/videos", vid))) die(`"${vid}" already exists`);
  ensureDir(p("hf"));
  const args = ["init", vid, "--non-interactive", "--skip-skills", `--resolution=${flag("landscape") ? "landscape" : "portrait"}`];
  for (const k of ["video", "audio"]) {
    const v = flag(k);
    if (typeof v === "string") args.push(`--${k}=${v}`);
  }
  cli(args, p("hf"));
  const palette = nextPalette();
  writeFileSync(join(hfDir(vid), "vidkits.json"), `${JSON.stringify({palette, outro: {cta: "for more tech in 60 seconds", next: ""}}, null, 2)}\n`);
  const P = PALETTES[palette];
  const css = Object.entries(P).map(([k, v]) => `  --vk-${k}: ${v};`).join("\n");
  writeFileSync(join(ensureDir(join(hfDir(vid), "assets")), "vidkits-palette.css"), `/* vidkits palette "${palette}" (§6). Use roles, never hex: var(--vk-accent) … */\n:root {\n${css}\n}\n`);
  console.log(`+ hf/${vid}/  palette: ${palette}; brief: briefs/${vid}.md; outro.next in hf/${vid}/vidkits.json`);
} else if (cmd === "preview" || cmd === "check") {
  const vid = needId();
  cli(cmd === "check" ? ["check", "--json"] : ["preview"], hfDir(vid));
} else if (cmd === "render") {
  const vid = needId();
  const out = join(ensureDir(outDir(vid)), `${vid}.mp4`);
  cli(["render", "--output", out, "--quality", "delivery"], hfDir(vid));
  console.log(`+ out/${vid}/${vid}.mp4  next: bun run normalize ${vid} && bun run encode ${vid}`);
} else if (cmd === "cover") {
  // §10: the cover is its own composition, not a frame of the cut.
  const vid = needId();
  if (!existsSync(join(hfDir(vid), "compositions/cover.html"))) die(`write hf/${vid}/compositions/cover.html first (a short still composition)`);
  const seq = join(ensureDir(outDir(vid)), "cover-seq");
  rmSync(seq, {recursive: true, force: true});
  cli(["render", "--composition", "compositions/cover.html", "--format", "png-sequence", "--output", seq], hfDir(vid));
  const first = readdirSync(seq).filter((f) => f.endsWith(".png")).sort()[0];
  if (!first) die("cover render produced no frame");
  const png = join(outDir(vid), `${vid}-cover.png`);
  cpSync(join(seq, first), png);
  const ff = Bun.spawnSync(["ffmpeg", "-v", "error", "-y", "-i", png, "-q:v", "2", png.replace(/\.png$/, ".jpg")]);
  if (ff.exitCode !== 0) die("ffmpeg could not write the cover jpg");
  rmSync(seq, {recursive: true, force: true});
  console.log(`+ out/${vid}/${vid}-cover.png and .jpg`);
} else {
  die("usage: bun run hf <new|preview|check|render|cover|skills> [<id>]");
}
