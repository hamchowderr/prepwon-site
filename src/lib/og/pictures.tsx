import { INDUSTRIES } from "@/components/home/industries";
import { frameOf, SECTIONS } from "@/lib/guides";
import type { AnyGuide } from "@/lib/guides/types";
import { TOOL_GROUPS } from "@/lib/integrations";
import { GOLD, INK, LINE, MUTED, PEACH, logoData } from "./card";

/** The same sample business the home page opens on. */
const SAMPLE = INDUSTRIES[0]!;

const PANEL = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  borderRadius: 24,
  border: LINE,
  backgroundColor: "#16172a",
  boxShadow: "0 30px 80px rgba(0,0,0,.45)",
} as const;

const PAPER = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: 22,
  padding: "34px 36px",
  borderRadius: 24,
  backgroundColor: "#fbf6ee",
  color: "#1e2033",
  boxShadow: "0 30px 80px rgba(0,0,0,.45)",
} as const;

const PAPER_LABEL = { display: "flex", fontSize: 19, fontWeight: 700, color: "#6b2f22" } as const;

/** Home: the live co-pilot during a call. */
export function CallPicture() {
  const { call, person, company } = SAMPLE;
  return (
    <div style={PANEL}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "22px 28px", borderBottom: LINE, fontSize: 24 }}>
        <div style={{ display: "flex", width: 14, height: 14, borderRadius: 7, backgroundColor: "#e5484d" }} />
        <span style={{ fontWeight: 700 }}>{person}</span>
        <span style={{ color: MUTED }}>{company}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, padding: 28 }}>
        <div style={{ display: "flex", gap: 14 }}>
          {call.metrics.slice(0, 3).map((m) => (
            <div
              key={m.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "14px 16px",
                borderRadius: 14,
                border: m.weak ? "1px solid rgba(253,204,92,.6)" : LINE,
                backgroundColor: m.weak ? "rgba(253,204,92,.10)" : "rgba(255,255,255,.02)",
              }}
            >
              <span style={{ fontSize: 19, color: m.weak ? GOLD : MUTED }}>{m.label}</span>
              <span style={{ fontFamily: "Newsreader", fontSize: 44, lineHeight: 1.1, color: m.weak ? GOLD : INK }}>{m.value}</span>
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            padding: "22px 24px",
            borderRadius: 18,
            backgroundImage: "linear-gradient(160deg,#3b4374,#262c50)",
          }}
        >
          <span style={{ fontSize: 20, fontWeight: 700, color: GOLD }}>Ask Next</span>
          <span style={{ fontFamily: "Newsreader", fontSize: 35, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            {`“${call.askNext}”`}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 22px",
            borderRadius: 14,
            border: "1px solid rgba(143,209,166,.4)",
            backgroundColor: "rgba(47,107,69,.25)",
            fontSize: 23,
          }}
        >
          <span>Best Offer Now</span>
          <span style={{ fontWeight: 700, color: "#b9e6c8" }}>{call.offer}</span>
        </div>
      </div>
    </div>
  );
}

function ReportHead() {
  return (
    <div style={{ display: "flex", flexDirection: "column", paddingBottom: 18, borderBottom: "1px solid #1e2033" }}>
      <span style={{ fontFamily: "Newsreader", fontSize: 44, lineHeight: 1.1, letterSpacing: "-0.03em" }}>{SAMPLE.company}</span>
      <span style={{ fontSize: 20, color: "#5e5c6e" }}>Pre-Call Report</span>
    </div>
  );
}

/** How It Works: the report's likely problem and the questions it hands you. */
export function QuestionsPicture() {
  const { brief } = SAMPLE;
  return (
    <div style={PAPER}>
      <ReportHead />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={PAPER_LABEL}>Likely Problem, Confirm on the Call</span>
        <span style={{ fontFamily: "Newsreader", fontSize: 32, lineHeight: 1.2, letterSpacing: "-0.02em" }}>{brief.leak}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <span style={PAPER_LABEL}>Ask on the Call</span>
        {brief.ask.slice(0, 2).map((q, i) => (
          <div key={q} style={{ display: "flex", gap: 12, fontSize: 23, lineHeight: 1.35 }}>
            <span style={{ fontWeight: 700, color: "#b64a1d" }}>{i + 1}</span>
            <span style={{ flex: 1 }}>{q}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Join the Beta: what the report already knows before the call. */
export function KnownPicture() {
  return (
    <div style={PAPER}>
      <ReportHead />
      <span style={PAPER_LABEL}>Known Before the Call</span>
      {SAMPLE.brief.known.slice(0, 3).map((k) => (
        <div key={k.fact} style={{ display: "flex", gap: 14, fontSize: 24, lineHeight: 1.35 }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#b64a1d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: 2 }}>
            <path d="M5 12.5l4.5 4.5L19 7" />
          </svg>
          <span style={{ flex: 1 }}>{k.fact}</span>
        </div>
      ))}
    </div>
  );
}

/** Who It's For: the gaps an industry usually has, each with the kind of build that fixes it. */
export function GapsPicture() {
  return (
    <div style={{ ...PANEL, padding: 28, gap: 16 }}>
      <span style={{ fontSize: 23, fontWeight: 700, color: PEACH }}>{`${SAMPLE.label}: Usual Gaps`}</span>
      {SAMPLE.patterns.map((p) => {
        const ai = p.fix.kind === "AI Step";
        return (
          <div key={p.problem} style={{ display: "flex", flexDirection: "column", gap: 10, padding: "18px 20px", borderRadius: 16, border: LINE }}>
            <span style={{ fontFamily: "Newsreader", fontSize: 29, lineHeight: 1.15, letterSpacing: "-0.02em" }}>{p.problem}</span>
            <span
              style={{
                alignSelf: "flex-start",
                padding: "4px 14px",
                borderRadius: 10,
                fontSize: 20,
                fontWeight: 700,
                color: ai ? GOLD : "#b9e6c8",
                backgroundColor: ai ? "rgba(253,204,92,.12)" : "rgba(47,107,69,.35)",
              }}
            >
              {p.fix.kind}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Guides: the five sections of one guide, or of every industry guide. */
export function GuidePicture({ guide }: { guide?: AnyGuide }) {
  return (
    <div style={{ ...PANEL, padding: 28, gap: 14 }}>
      <span style={{ fontSize: 23, fontWeight: 700, color: PEACH }}>{guide ? ("industry" in guide ? `${guide.industry}: What to Ask` : "Five Steps") : "Every Guide Asks About"}</span>
      {(guide ? frameOf(guide).sections : SECTIONS).map((q, i) => (
        <div key={q.id} style={{ display: "flex", alignItems: "center", gap: 18, padding: "13px 18px", borderRadius: 16, border: LINE }}>
          <span style={{ fontFamily: "Newsreader", fontSize: 34, lineHeight: 1, color: PEACH }}>{i + 1}</span>
          <span style={{ fontSize: 25, fontWeight: 700 }}>{q.topic}</span>
        </div>
      ))}
    </div>
  );
}

/** Integrations: every connected tool's logo, once each. */
export async function LogosPicture() {
  const tools = [...new Map(TOOL_GROUPS.flatMap((g) => g.tools).map((t) => [t.name, t])).values()];
  const logos = await Promise.all(tools.map(async (t) => ({ name: t.name, src: await logoData(t.logo) })));
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 19, width: "100%" }}>
      {logos.map((l) => (
        <div
          key={l.name}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 118,
            height: 118,
            borderRadius: 24,
            backgroundColor: "#fbf6ee",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.src} alt="" width={62} height={62} style={{ objectFit: "contain" }} />
        </div>
      ))}
    </div>
  );
}
