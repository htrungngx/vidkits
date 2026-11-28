import {DEFAULT_PALETTE, type Palette} from "./theme";

/**
 * The channel's rotating palettes (§6). Roles never change meaning between
 * videos: `accent` is the highlight and the current caption word, `warn` the
 * measurement, `bad` the punch (red family, kept rare), `good` the answer.
 * Only the hues rotate, so two videos side by side in a profile grid do not
 * look like the same video twice. `bun run new` picks the next name in
 * `paletteRotation` (docs/soul/thresholds.json) and writes it to video.json.
 */
export const PALETTES: Record<string, Palette> = {
  ocean: DEFAULT_PALETTE,
  ember: {
    bg: "#140B08",
    deep: "#1E120D",
    surface: "#2E1C14",
    accent: "#FF8A3D",
    accentSoft: "#FFC9A3",
    warn: "#FFD23F",
    bad: "#FF3B5C",
    good: "#7BE07B",
    text: "#FFFFFF",
    muted: "#C9B3A6",
  },
  violet: {
    bg: "#0E0A18",
    deep: "#171127",
    surface: "#241B3B",
    accent: "#B18CFF",
    accentSoft: "#DCCBFF",
    warn: "#FFD23F",
    bad: "#FF4D6D",
    good: "#6EE7B7",
    text: "#FFFFFF",
    muted: "#B4AACB",
  },
  lime: {
    bg: "#0A120A",
    deep: "#111C11",
    surface: "#1B2A1B",
    accent: "#B7F34B",
    accentSoft: "#DFFAAE",
    warn: "#FFD23F",
    bad: "#FF4D4D",
    good: "#5EEAD4",
    text: "#FFFFFF",
    muted: "#A9BCA9",
  },
  rose: {
    bg: "#150A10",
    deep: "#21101A",
    surface: "#341A29",
    accent: "#FF6FB5",
    accentSoft: "#FFC2E0",
    warn: "#FFD23F",
    bad: "#FF3B30",
    good: "#7BE07B",
    text: "#FFFFFF",
    muted: "#C8AABA",
  },
};

/**
 * Flat palettes (2026-11-28): a solid poster ground per video, confident ink, one
 * accent with a job. Checked against Hallmark's "spent" list: no near-black with a
 * neon accent, no purple-to-blue, no cream with a serif, no pale ground with a timid
 * accent. `surface` is the tile colour on the ground; `muted` is ink at rest.
 */
const FLAT: Record<string, Palette> = {
  cobalt: {bg: "#1E3FD6", deep: "#1835B8", surface: "#2E4FE4", accent: "#FFD23F", accentSoft: "#FFFFFF", warn: "#FFD23F", bad: "#FF7A66", good: "#7CF0B1", text: "#FFFFFF", muted: "#B9C5FF", flat: true},
  vermilion: {bg: "#E24A2E", deep: "#C83E25", surface: "#EE5A3E", accent: "#FFFFFF", accentSoft: "#FFE7DF", warn: "#FFF1A8", bad: "#1A0E0B", good: "#FFFFFF", text: "#1A0E0B", muted: "#6A2416", flat: true},
  pine: {bg: "#0F4A3D", deep: "#0B3A30", surface: "#165A4A", accent: "#F5C543", accentSoft: "#E3F1EA", warn: "#F5C543", bad: "#FF8370", good: "#A9F0C8", text: "#F3F6EE", muted: "#9DC2B3", flat: true},
  ochre: {bg: "#E5A72A", deep: "#CC9019", surface: "#F0B53A", accent: "#16110A", accentSoft: "#FFFFFF", warn: "#FFFFFF", bad: "#8C1C0F", good: "#0F4A3D", text: "#16110A", muted: "#634814", flat: true},
  concrete: {bg: "#D6D9D2", deep: "#C4C8BF", surface: "#E6E8E2", accent: "#E24A2E", accentSoft: "#16181A", warn: "#1E3FD6", bad: "#E24A2E", good: "#0E7A55", text: "#16181A", muted: "#5C615B", flat: true},
};
Object.assign(PALETTES, FLAT);

/** The palette a video names in video.json, or the default when it names none. */
export const paletteFor = (name?: string): Palette => (name && PALETTES[name]) || DEFAULT_PALETTE;
