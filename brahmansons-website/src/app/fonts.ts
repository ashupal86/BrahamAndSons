import localFont from "next/font/local";

/** Display face (Fontshare, ITF Free Font License): hero lines, headings, project titles only. */
export const gambetta = localFont({
  src: [
    { path: "../fonts/Gambetta-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Gambetta-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-gambetta",
  display: "swap",
});

/** Body face for non-Apple devices; Apple devices render San Francisco via -apple-system first. */
export const switzer = localFont({
  src: "../fonts/Switzer-Variable.woff2",
  variable: "--font-switzer",
  weight: "100 900",
  display: "swap",
  preload: false,
});
