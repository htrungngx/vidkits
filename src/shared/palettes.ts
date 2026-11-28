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

/** The palette a video names in video.json, or the default when it names none. */
export const paletteFor = (name?: string): Palette => (name && PALETTES[name]) || DEFAULT_PALETTE;
