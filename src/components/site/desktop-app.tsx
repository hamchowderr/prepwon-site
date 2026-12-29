import { Check } from "lucide-react";
import { INDUSTRIES } from "@/components/home/industries";
import { GlowCard, Reveal } from "@/components/site/motion";
import { ToolLogo } from "@/components/site/tool-logo";
import { HERO_CALL_APPS } from "@/lib/integrations";
import { cn } from "@/lib/utils";

const CALL = INDUSTRIES[0]!;
const LINE = "[border:1px_solid_rgba(241,236,246,.10)]";
const SYSTEMS = [
  { name: "Windows", logo: "/logos/windows.svg" },
  { name: "Mac", logo: "/logos/apple.svg" },
  { name: "Linux", logo: "/logos/linux.svg" },
];
const CAPTION_CLASSES = ["t1", "t2", "t3", "t4"];
const WAVE_DELAYS = ["0s", "0.3s", "0.15s", "0.45s", "0.2s"];

function Person({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className} fill="currentColor">
      <circle cx="24" cy="18" r="9" />
      <path d="M6 46c1-11 8-16 18-16s17 5 18 16z" />
    </svg>
  );
}

function RecordingSign() {
  return (
    <span className="flex flex-none items-center gap-[7px] text-[12.5px] font-semibold">
      <i className="pul size-[8px] rounded-full bg-[#e5484d]" />
      Recording
    </span>
  );
}

/** The app's own window: the next question, the gap found and the owner's numbers. */
function QuestionWindow() {
  const { call } = CALL;
  return (
    <div className="overflow-hidden rounded-[14px] [border:1px_solid_rgba(241,236,246,.16)] bg-[#12131f] [box-shadow:0_40px_90px_-24px_rgba(0,0,0,.95)]">
      <div className="flex min-h-[46px] items-center gap-[9px] bg-[#1e2033] px-[14px]">
        <span className="flex size-[22px] flex-none items-center justify-center rounded-[6px] bg-[#3b426d] text-[#f2b89a]">
          <Check aria-hidden="true" className="size-[14px]" strokeWidth={3} />
        </span>
        <span className="min-w-0 flex-1 truncate text-[13.5px] font-bold">{CALL.company}</span>
        <RecordingSign />
      </div>
      <div className="flex flex-col gap-[12px] p-[14px]">
        <div className="grid rounded-[12px] bg-[#3b426d] p-[14px_16px]">
          <span className="text-[12.5px] font-bold text-[#fdcc5c]">Ask Next</span>
          <p className="a1 m-[6px_0_0] font-serif text-[20px] leading-[1.22] opacity-0 [grid-area:2/1]">&ldquo;{call.askFirst}&rdquo;</p>
          <p className="a2 m-[6px_0_0] font-serif text-[20px] leading-[1.22] [grid-area:2/1]">&ldquo;{call.askNext}&rdquo;</p>
        </div>
        <dl className="m-0 text-[13px]">
          {call.metrics.map((m) => (
            <div key={m.label} className="flex justify-between gap-[12px] [border-top:1px_solid_#2c2d44] py-[6px] font-semibold">
              <dt className={cn(m.weak && "text-[#8fd1a5]")}>{m.label}</dt>
              <dd className={cn("m-0", m.weak && "nv")}>{m.value}</dd>
            </div>
          ))}
        </dl>
        <div className="of rounded-[12px] [border:1.5px_solid_#8fd1a5] bg-[#1c2b2b] p-[10px_14px]">
          <span className="block text-[12.5px] font-bold text-[#8fd1a5]">Gap Found · Conversion</span>
          <span className="mt-[2px] block text-[13px] leading-[1.45]">Calls go to voicemail before anyone books.</span>
        </div>
      </div>
    </div>
  );
}

/** A video call on a computer screen with the app's window over it; on phones the window sits under the call. */
function DesktopPicture() {
  return (
    <div
      role="img"
      aria-label="A video call on a computer with the prepwon window beside it, showing the next question to ask, the gap that was found and the owner's numbers."
      data-desktop-picture
      className="rounded-[20px] [border:1px_solid_rgba(241,236,246,.12)] bg-[radial-gradient(70%_90%_at_20%_0%,#2b3157,#16172a_70%)] p-[14px] [box-shadow:0_50px_120px_-50px_rgba(242,184,154,.3)] md:p-[22px]"
    >
      <div aria-hidden="true" className="relative">
        <div className={cn("flex flex-col overflow-hidden rounded-[14px] bg-[#0b0c17] md:min-h-[520px]", LINE)}>
          <div className="flex items-center gap-[10px] [border-bottom:1px_solid_rgba(241,236,246,.08)] p-[12px_16px] text-[13px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={HERO_CALL_APPS[0]!.logo} alt="" width={16} height={16} />
            <span className="font-semibold">Discovery Call</span>
            <span className="font-mono text-[#9a96aa]">14:32</span>
          </div>
          <div className="relative flex flex-1 flex-col items-center justify-center p-[28px_16px_20px] md:mr-[372px]">
            <span className="flex size-[104px] items-end justify-center overflow-hidden rounded-full bg-[linear-gradient(160deg,#f2b89a,#b9785c)] text-[#4b2a20] md:size-[148px]">
              <Person className="size-[88%]" />
            </span>
            <span className="mt-[16px] flex items-center gap-[10px] text-[15px] font-semibold">
              {CALL.person}
              <span className="wv flex h-[16px] items-center gap-[3px]">
                {WAVE_DELAYS.map((delay) => (
                  <i key={delay} className="block h-[16px] w-[3px] rounded-[2px] bg-[#f2b89a]" style={{ animationDelay: delay }} />
                ))}
              </span>
            </span>
            <div className="mt-[22px] flex min-h-[112px] w-full max-w-[440px] flex-col gap-[6px]">
              {CALL.call.lines.map((line, i) => (
                <p key={line.text} className={cn(CAPTION_CLASSES[i], "m-0 text-[14px] leading-[1.45] text-[#9a96aa]")}>
                  <b className="font-semibold text-[#f3efe7]">{line.who}</b>&nbsp; {line.text}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="relative mx-auto -mt-[14px] w-[calc(100%-20px)] md:absolute md:top-[62px] md:right-[18px] md:mt-0 md:w-[340px]">
          <QuestionWindow />
        </div>
      </div>
    </div>
  );
}

const PICTURE = cn("flex h-[168px] flex-col justify-center gap-[8px] rounded-[12px] bg-[#0e0f1c] p-[14px]", LINE);

/** Who is in the call: two people and no notetaker. */
function TwoPeople() {
  return (
    <div className={PICTURE}>
      {["You", CALL.person].map((name, i) => (
        <span key={name} className={cn(i ? "bf3" : "bf2", "flex items-center gap-[10px] rounded-[9px] p-[8px_12px] text-[14px]", LINE)}>
          <Person className="size-[20px] text-[#f2b89a]" />
          {name}
        </span>
      ))}
      <span className="bf4 pl-[2px] text-[13px] text-[#9a96aa]">2 People in the Call</span>
    </div>
  );
}

/** The question to ask, then the button that starts recording. */
function AskFirst() {
  return (
    <div className={PICTURE}>
      <p className="m-0 font-serif text-[17px] leading-[1.3]">&ldquo;Is it okay if I record this, so I can listen instead of taking notes?&rdquo;</p>
      <span className="bf4 flex min-h-[36px] items-center justify-center rounded-[9px] bg-[#f2b89a] text-[13.5px] font-bold text-[#14151f]">
        {CALL.firstName} Said Yes
      </span>
    </div>
  );
}

/** The same shared screen twice: with the window for the rep, without it for the prospect. */
function SharedScreen() {
  return (
    <div className={cn(PICTURE, "flex-row items-center justify-stretch gap-[10px]")}>
      {["You See", `${CALL.firstName} Sees`].map((who, i) => (
        <div key={who} className="flex min-w-0 flex-1 flex-col gap-[8px]">
          <svg viewBox="0 0 120 76" aria-hidden="true" className="w-full" fill="none">
            <rect x=".5" y=".5" width="119" height="75" rx="6" stroke="rgba(241,236,246,.35)" />
            <path d="M12 18h44M12 30h56M12 42h36M12 54h50" stroke="rgba(241,236,246,.3)" strokeWidth="2" />
            {i === 0 && (
              <g className="bf3">
                <rect x="74" y="10" width="38" height="50" rx="4" fill="#3b426d" stroke="#f2b89a" />
                <path d="M80 20h16M80 29h26M80 37h20" stroke="#fbf6ee" strokeWidth="2" />
              </g>
            )}
          </svg>
          <span className="text-center text-[13px] text-[#9a96aa]">{who}</span>
        </div>
      ))}
    </div>
  );
}

const POINTS = [
  {
    title: "No Bot in the Call",
    body: "On Windows and Mac, it records from your own computer, so nobody extra joins your Zoom, Google Meet or Microsoft Teams call.",
    Picture: TwoPeople,
  },
  {
    title: "Ask First, Then Record",
    body: "It gives you the words to ask with. Recording starts when they say yes and you press the button.",
    Picture: AskFirst,
  },
  {
    title: "Hidden When You Share",
    body: "Share your screen on Windows and the window stays out of it. The prospect sees what you share, not your notes.",
    Picture: SharedScreen,
  },
];

/**
 * The desktop app. Recording works on Windows and Mac only (Recall's SDK has no Linux build), and only
 * Windows reliably hides a window from a shared screen, so the cards say which. Nobody can download it yet, so it says Coming Soon and links nowhere.
 */
export function DesktopApp() {
  return (
    <section id="desktop-app" className="scroll-mt-[60px] [border-top:1px_solid_rgba(241,236,246,.10)] p-[120px_0]">
      <div className="w flex flex-col gap-[40px]">
        <Reveal>
          <h2 className="h2 max-w-[1040px]">
            A Desktop App, Too.
            <br />
            <span>Find the Real Problem on the Call.</span>
          </h2>
        </Reveal>
        <div className="flex flex-wrap items-center justify-between gap-[24px]">
          <p className="m-0 max-w-[660px] text-[18px] leading-[1.6] text-[#9a96aa]">
            Owners come to a call with problems they know about, and some they don&apos;t. The prepwon desktop app sits beside
            your meeting and keeps their numbers, the gaps and the questions that bring both out in one place.
          </p>
          <div data-coming-soon className="flex flex-col gap-[10px] max-sm:w-full">
            <span className="text-[15px] font-semibold text-[#f2b89a]">Coming Soon</span>
            <ul className="m-0 grid list-none grid-cols-3 gap-[8px] p-0">
              {SYSTEMS.map((system) => (
                <li
                  key={system.name}
                  className={cn("flex items-center gap-[10px] rounded-[12px] bg-[rgba(255,255,255,.02)] p-[10px_14px] text-[14.5px] font-semibold max-sm:flex-col max-sm:gap-[8px]", LINE)}
                >
                  <ToolLogo src={system.logo} alt="" />
                  {system.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Reveal>
          <DesktopPicture />
        </Reveal>
        <Reveal stagger={0.1} className="grid gap-[16px] md:grid-cols-3">
          {POINTS.map(({ title, body, Picture }) => (
            <GlowCard key={title} className="flex flex-col gap-[14px]" padding="22px">
              <div aria-hidden="true">
                <Picture />
              </div>
              <h3 className="m-[6px_0_0] text-[19px] font-semibold tracking-[-0.02em]">{title}</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-[#9a96aa]">{body}</p>
            </GlowCard>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
