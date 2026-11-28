/**
 * `bun run intro`: render the README intro (src/brand/) to docs/assets/intro.gif.
 * mp4 first, then a two-pass GIF (palettegen + paletteuse) at 720 px wide, 50 fps (the GIF maximum: 2 cs per frame; 60 fps would play at 10 fps in browsers).
 */
import {join} from "node:path";
import {die, ensureDir, p} from "./lib/paths";

const tmp = ensureDir(p("out", "brand"));
const mp4 = join(tmp, "intro.mp4");
const pal = join(tmp, "palette.png");
const gif = p("docs/assets/intro.gif");
const run = (cmd: string[]) => {
  const r = Bun.spawnSync(cmd, {stdout: "inherit", stderr: "pipe"});
  if (r.exitCode !== 0) die(`${cmd[0]} failed:\n${r.stderr.toString().trim().split("\n").slice(-6).join("\n")}`);
};
run(["bunx", "remotion", "render", "src/brand/entry.tsx", "Intro", mp4, "--codec=h264", "--log=error"]);
const vf = "fps=50,scale=720:-1:flags=lanczos";
run(["ffmpeg", "-v", "error", "-y", "-i", mp4, "-vf", `${vf},palettegen=max_colors=64:stats_mode=diff`, pal]);
run(["ffmpeg", "-v", "error", "-y", "-i", mp4, "-i", pal, "-lavfi", `${vf}[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`, "-loop", "0", gif]);
const size = Bun.file(gif).size;
console.log(`+ docs/assets/intro.gif  ${(size / 1024 / 1024).toFixed(2)} MB`);
