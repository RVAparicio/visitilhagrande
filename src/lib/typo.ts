// Tipografía de SALIDA VISUAL (RONDA 3 · R3.4). Solo para títulos que se ven
// (H1 de entradas/guías/hubs y títulos de tarjeta); nunca para <title>, meta,
// JSON-LD ni el contenido. Los scripts de comparación normalizan   a espacio.

// Francés: «:», «;», «!» y «?» no pueden quedar solos al inicio de una línea:
// el espacio que los precede pasa a ser de no separación.
export function frNbsp(text: string, lang: string): string {
  if (lang !== 'fr') return text;
  return text.replace(/ ([:;!?])/g, ' $1');
}
