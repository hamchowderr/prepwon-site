export type Figure = { prefix: string; value: number; decimals: number; suffix: string };

/** Splits a figure such as "$1,200", "35%" or "2.4" into its number and the text around it; null when it has no number. */
export function parseFigure(text: string): Figure | null {
  const match = /^(\D*?)(\d[\d,]*(?:\.(\d+))?)(\D*)$/.exec(text);
  if (!match) return null;
  return {
    prefix: match[1]!,
    value: Number(match[2]!.replaceAll(",", "")),
    decimals: match[3]?.length ?? 0,
    suffix: match[4]!,
  };
}
