/**
 * Canvas, palette and type for every video. Components take a `Palette` prop
 * instead of importing colours directly, so a channel re-skins the kit by
 * editing one object, not every scene.
 */
export const W = 1080;
export const H = 1920;
/** Frame rate of videos made before 2026-11-28; new videos set FPS = 60 in their timing.ts. */
export const FPS = 30;

export type Palette = {
  /** Frame background behind everything. */
  bg: string;
  /** Darker layer for scrims and panels. */
  deep: string;
  /** Panel and card surface. */
  surface: string;
  /** The one colour that means "look here": current caption word, key line. */
  accent: string;
  accentSoft: string;
  /** Numbers and warnings. */
  warn: string;
  /** Reserve for the punch. Overuse kills it. */
  bad: string;
  good: string;
  text: string;
  muted: string;
  /** The flat design (2026-11-28, after Hallmark): solid ground, no glow or gradients, display type in sentence case. Legacy palettes leave it unset. */
  flat?: boolean;
};

export const DEFAULT_PALETTE: Palette = {
  bg: "#0B1016",
  deep: "#121A23",
  surface: "#1B2733",
  accent: "#3FD0FF",
  accentSoft: "#A6E9FF",
  warn: "#FFC83D",
  bad: "#FF4D4D",
  good: "#7BE07B",
  text: "#FFFFFF",
  muted: "#A7B4C2",
};

export const FONT = {
  sans: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
  mono: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
  /** Flat design: one display face for every text, and a mono for real data only (addresses, code). */
  display: '"Rethink Sans", system-ui, sans-serif',
  data: '"JetBrains Mono", ui-monospace, Menlo, monospace',
} as const;
