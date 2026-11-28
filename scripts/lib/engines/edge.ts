import {join} from "node:path";
import type {Engine, Timed} from "./types";

/**
 * Microsoft Edge online voices through the Python `edge-tts` bridge: free, no key,
 * good English. One request per line, with word boundaries from the service.
 *
 * The service can hang or return no audio; every call has a hard timeout and
 * a short retry with backoff. A transient empty stream is not a script
 * failure: do not rewrite the line that happened to fail (§4).
 */
const TIMEOUT_MS = 30_000;
const RETRIES = 2;

const withTimeout = <T>(p: Promise<T>, ms: number, what: string) =>
  new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(`${what} timed out after ${ms / 1000}s`)), ms);
    p.then(
      (v) => (clearTimeout(t), resolve(v)),
      (e) => (clearTimeout(t), reject(e)),
    );
  });

const PY = join(process.cwd(), ".venv-edge", "bin", "python");
const BRIDGE = join(import.meta.dir, "edge_bridge.py");

/**
 * One line through the Python bridge (edge-tts >= 7.3.0, Sec-MS-GEC v2).
 * The JS `edge-tts-universal` 1.4.0 still sends the v1 handshake and gets
 * 403 since Oct 2026 (rany2/edge-tts#490), so the bridge is the default path.
 */
const once = async (text: string, voice: string, file: string) => {
  if (!(await Bun.file(PY).exists())) {
    throw new Error('missing .venv-edge: run `python3 -m venv .venv-edge && .venv-edge/bin/pip install "edge-tts==7.3.1"`');
  }
  const p = Bun.spawn([PY, BRIDGE, "--voice", voice, "--out", file], {stdin: new Blob([text]), stdout: "pipe", stderr: "pipe"});
  const [out, err, code] = await Promise.all([new Response(p.stdout).text(), new Response(p.stderr).text(), p.exited]);
  if (code !== 0) throw new Error(err.trim().split("\n").pop() || `edge_bridge exited ${code}`);
  const {words} = JSON.parse(out) as {words: Timed[]};
  return {words};
};

export const edge: Engine = {
  name: "edge",
  defaultVoice: "en-US-AndrewNeural",
  synth: async (lines, voice, work) => {
    const out = [];
    for (const [i, l] of lines.entries()) {
      const file = join(work, `line-${i}.mp3`);
      let last: unknown;
      let got: Awaited<ReturnType<typeof once>> | undefined;
      for (let attempt = 0; attempt <= RETRIES && !got; attempt++) {
        if (attempt) await Bun.sleep(1500 * attempt);
        try {
          got = await withTimeout(once(l.spoken, voice.voice ?? edge.defaultVoice, file), TIMEOUT_MS, `edge line ${i + 1}`);
        } catch (e) {
          last = e;
          console.warn(`  ! edge line ${i + 1} attempt ${attempt + 1}: ${(e as Error).message}`);
        }
      }
      if (!got) throw new Error(`edge failed on line ${i + 1} ("${l.spoken.slice(0, 40)}…"): ${(last as Error)?.message}`);
      out.push({file, lines: [{start: 0, end: Number.POSITIVE_INFINITY, words: got.words}]});
      process.stdout.write(".");
    }
    process.stdout.write("\n");
    return out;
  },
};
