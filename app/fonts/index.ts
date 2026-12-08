import localFont from "next/font/local";

/**
 * FiraGO (bBox Type, SIL Open Font License — see firago/OFL.txt), one typeface for all three
 * languages. Each language gets its own subset so a page only downloads the letters it uses:
 * Georgian + Latin, Cyrillic + Latin, or Latin alone (~30–40 KB per weight).
 * To regenerate the files, subset FiraGO's TTFs with fonttools' pyftsubset (--flavor=woff2).
 */

export const firagoGeorgian = localFont({
  src: [
    { path: "./firago/ka-400.woff2", weight: "400" },
    { path: "./firago/ka-500.woff2", weight: "500" },
    { path: "./firago/ka-600.woff2", weight: "600" },
    { path: "./firago/ka-700.woff2", weight: "700" },
    { path: "./firago/ka-800.woff2", weight: "800" },
  ],
  display: "swap",
  variable: "--font-sans",
  fallback: ["BPG Arial", "Arial", "sans-serif"],
});

export const firagoCyrillic = localFont({
  src: [
    { path: "./firago/ru-400.woff2", weight: "400" },
    { path: "./firago/ru-500.woff2", weight: "500" },
    { path: "./firago/ru-600.woff2", weight: "600" },
    { path: "./firago/ru-700.woff2", weight: "700" },
    { path: "./firago/ru-800.woff2", weight: "800" },
  ],
  display: "swap",
  variable: "--font-sans",
  fallback: ["Arial", "sans-serif"],
});

export const firagoLatin = localFont({
  src: [
    { path: "./firago/en-400.woff2", weight: "400" },
    { path: "./firago/en-500.woff2", weight: "500" },
    { path: "./firago/en-600.woff2", weight: "600" },
    { path: "./firago/en-700.woff2", weight: "700" },
    { path: "./firago/en-800.woff2", weight: "800" },
  ],
  display: "swap",
  variable: "--font-sans",
  fallback: ["Arial", "sans-serif"],
});

