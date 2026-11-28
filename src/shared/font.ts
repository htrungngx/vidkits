import {loadFont as loadInter} from "@remotion/google-fonts/Inter";
import {loadFont as loadJetBrainsMono} from "@remotion/google-fonts/JetBrainsMono";
import {loadFont as loadRethinkSans} from "@remotion/google-fonts/RethinkSans";

/**
 * Inter (SIL Open Font License), bundled through @remotion/google-fonts so
 * every machine renders the same glyph widths. A font borrowed from the OS
 * renders differently on another machine and silently moves line breaks,
 * which invalidates every still you reviewed (§6).
 *
 * The loader blocks rendering until the font is ready, so frame 0 never
 * flashes a fallback face. It fetches from Google Fonts on first use; to render
 * offline, put a font file in public/fonts and load it with @font-face here.
 */
let loaded = false;

export const loadFont = () => {
  if (loaded) return;
  loaded = true;
  loadInter("normal", {weights: ["400", "500", "600", "700", "800", "900"], subsets: ["latin", "latin-ext"]});
  // Flat design faces (OFL): Rethink Sans for all display and caption text, JetBrains Mono for data.
  loadRethinkSans("normal", {weights: ["400", "500", "700", "800"], subsets: ["latin", "latin-ext"]});
  loadJetBrainsMono("normal", {weights: ["500", "700"], subsets: ["latin"]});
};
