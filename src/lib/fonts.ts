import { Google_Sans_Flex } from "next/font/google";

// Una sola familia variable (eje de peso) para títulos y texto: menos bytes y un tono más sobrio.
export const sans = Google_Sans_Flex({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-gsans",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});
