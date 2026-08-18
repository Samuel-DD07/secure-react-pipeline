import { Archivo, JetBrains_Mono } from "next/font/google";

/**
 * Two families, two jobs.
 *
 * Archivo is the whole interface: a technical grotesk whose variable axis
 * reaches 900, which is what the oversized display type needs - a heading set
 * at 12vw only reads as intentional at the very top of the weight range.
 *
 * JetBrains Mono carries the HUD layer: section indices, metadata rows, the
 * status bar. Monospace is doing semantic work here, not decoration - it is
 * what separates machine-readable chrome from authored prose.
 */
export const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
