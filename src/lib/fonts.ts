import { Inter, JetBrains_Mono } from "next/font/google";

// Sistema "Lacre y alba" (DESIGN.md): Inter carga la voz y la interfaz; JetBrains Mono, los datos.
// next/font las sirve desde el propio sitio (sin pedidos a Google en tiempo de ejecución).
export const sans = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});
