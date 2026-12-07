import { Geist, Geist_Mono, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";

/* Self-hosted by next/font. Each is exposed as a CSS variable that styles/base/tokens.css maps to the
   --f-* font tokens. */

export const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-geist" });

export const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist-mono" });

export const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });

/** Display face for the big uppercase headlines: the variable font as WOFF2, subset to Latin (the
    characters of Google Fonts' "latin" range; every glyph, feature and the weight axis kept). */
export const bounded = localFont({
  src: "../assets/fonts/bounded-variable-latin.woff2",
  weight: "100 900",
  variable: "--font-bounded",
});

export const fontVariables = [geist, geistMono, plexMono, bounded].map((f) => f.variable).join(" ");
