// Email y teléfono ofuscados: no aparecen en texto plano en el HTML exportado.
// Se arman en el navegador recién cuando hacen falta (ver components/ContactLinks.tsx).
const K = 7;
const enc = (codes: number[]) => codes.map((c) => String.fromCharCode(c - K)).join("");

// "ignaguerin" · "gmail.com" · "5493764731634", desplazados K posiciones.
const U = [112, 110, 117, 104, 110, 124, 108, 121, 112, 117];
const D = [110, 116, 104, 112, 115, 53, 106, 118, 116];
const P = [60, 59, 64, 58, 62, 61, 59, 62, 58, 56, 61, 58, 59];

export const getEmail = () => `${enc(U)}@${enc(D)}`;
export const getPhone = () => enc(P);
