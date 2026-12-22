import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { ImageResponse } from "next/og";

/** The size every social site crops from: 1.91 to 1. */
export const OG_SIZE = { width: 1200, height: 630 };

export const NIGHT = "#0e0f1c";
export const INK = "#f3efe7";
export const MUTED = "#a9a5b8";
export const PEACH = "#f2b89a";
export const GOLD = "#fdcc5c";
export const LINE = "1px solid rgba(241,236,246,.14)";

/** A /logos/ file as a data URL; the image renderer has no server to fetch from. */
export async function logoData(logo: string): Promise<string> {
  const type = logo.endsWith(".svg") ? "image/svg+xml" : "image/png";
  const file = await readFile(join(process.cwd(), "public/logos", basename(logo)));
  return `data:${type};base64,${file.toString("base64")}`;
}

/** The renderer reads WOFF but not the WOFF2 files next/font serves, so these live in src/assets/og. */
async function fonts() {
  const font = (file: string) => readFile(join(process.cwd(), "src/assets/og", file));
  const [serif, italic, medium, bold] = await Promise.all([
    font("newsreader-latin-400-normal.woff"),
    font("newsreader-latin-400-italic.woff"),
    font("manrope-latin-500-normal.woff"),
    font("manrope-latin-700-normal.woff"),
  ]);
  return [
    { name: "Newsreader", data: serif, weight: 400, style: "normal" },
    { name: "Newsreader", data: italic, weight: 400, style: "italic" },
    { name: "Manrope", data: medium, weight: 500, style: "normal" },
    { name: "Manrope", data: bold, weight: 700, style: "normal" },
  ] as const;
}

function Wordmark() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 52,
          height: 52,
          borderRadius: 14,
          backgroundImage: "linear-gradient(160deg,#4a5288,#2c3258)",
        }}
      >
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={PEACH} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5l4.5 4.5L19 7" />
        </svg>
      </div>
      <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: 44, letterSpacing: "-0.03em" }}>prepwon</div>
    </div>
  );
}

/** The page's headline, one array entry per line; the word between asterisks gets the site's peach italic. */
function Headline({ lines, fontSize }: { lines: string[]; fontSize: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", fontFamily: "Newsreader", fontSize, lineHeight: 1, letterSpacing: "-0.045em" }}>
      {lines.map((line) => (
        <div key={line} style={{ display: "flex", columnGap: fontSize * 0.22, whiteSpace: "nowrap" }}>
          {line.split(" ").map((word, i) =>
            word.startsWith("*") ? (
              <span key={i} style={{ fontStyle: "italic", color: PEACH }}>
                {word.replaceAll("*", "")}
              </span>
            ) : (
              <span key={i}>{word}</span>
            ),
          )}
        </div>
      ))}
    </div>
  );
}

/** One page's social picture: the wordmark and headline beside a piece of the product. */
export async function socialCard({
  headline,
  headlineSize = 82,
  note,
  picture,
}: {
  headline: string[];
  headlineSize?: number;
  note: string;
  picture: React.ReactNode;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 56px",
          color: INK,
          fontFamily: "Manrope",
          fontWeight: 500,
          backgroundColor: NIGHT,
          backgroundImage:
            "radial-gradient(circle at 10% 0%, rgba(242,184,154,.20), rgba(242,184,154,0) 45%), radial-gradient(circle at 95% 70%, rgba(74,82,136,.55), rgba(74,82,136,0) 50%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 510, height: 518 }}>
          <Wordmark />
          <Headline lines={headline} fontSize={headlineSize} />
          <div style={{ display: "flex", fontSize: 26, lineHeight: 1.35, color: MUTED }}>{note}</div>
        </div>
        <div style={{ display: "flex", width: 530 }}>{picture}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: [...(await fonts())] },
  );
}
