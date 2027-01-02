import { Check as CheckIcon, PhoneCall, Users, Workflow, Wrench } from "lucide-react";
import Link from "next/link";
import type { FixKind, Industry } from "@/components/home/industries";
import { BriefReady, LogoTile, PANEL, ScrollStory, type StoryStep } from "@/components/home/story";
import { Check } from "@/components/site/check";
import { cn } from "@/lib/utils";
import { GlowCard, Reveal } from "@/components/site/motion";

const REVEAL = ["bf1", "bf2", "bf3", "bf4", "bf5"];

type Audience = {
  id: string;
  name: string;
  Icon: typeof Users;
  /** One line under the name in the hero picture. */
  line: string;
  title: string;
  body: (ind: Industry) => string;
  points: string[];
};

export const AUDIENCES: Audience[] = [
  {
    id: "agencies",
    name: "Automation & AI Agencies",
    Icon: Workflow,
    line: "Find the gap first, then pick the fix",
    title: "Find the Gap First. Then Pick the Fix.",
    body: (ind) =>
      `Not every gap needs AI. Before you meet ${ind.firstName}, prepwon lists what usually goes wrong for a ${ind.label.toLowerCase()} and the kind of fix each one usually needs: fixed steps that run the same way every time, or an AI step where the work needs judgment. It matches them to your own services and prices, and you confirm on the call which gap costs them most.`,
    points: [
      "What usually goes wrong in each industry",
      "Fixed Steps or AI Step, marked for each gap",
      "Your services and prices in one playbook every rep uses",
    ],
  },
  {
    id: "voice",
    name: "Voice AI Agencies",
    Icon: PhoneCall,
    line: "Scope the agent from how they handle calls today",
    title: "Scope the Voice Agent Before You Demo It.",
    body: (ind) =>
      `Before ${ind.firstName}'s call, prepwon checks how ${ind.company} takes calls and bookings today and what its reviews say about getting through. The report gives you the questions that scope the agent: who answers after hours, how many calls reach voicemail, and where bookings should land.`,
    points: [
      "How they take calls and bookings today, from their site and reviews",
      "Questions that scope the agent before the demo",
      "Notes on the contact, ready for the proposal",
    ],
  },
  {
    id: "solo",
    name: "Solo Builders",
    Icon: Wrench,
    line: "Homework done before every booked call",
    title: "Build All Day. Walk Into Calls Prepared.",
    body: (ind) =>
      `You build and you sell. A few minutes after ${ind.firstName} books, the pre-call report is in Slack with the likely problem and the first question, so you stop winging discovery between builds.`,
    points: [
      "A pre-call report before every booked call",
      "The next question on screen while you talk",
      "Follow-up notes written for you",
    ],
  },
  {
    id: "teams",
    name: "Agency Sales Teams",
    Icon: Users,
    line: "The same good call from every closer",
    title: "The Same Good Call, From Every Closer.",
    body: () =>
      "Setters and closers ask different questions and log different notes. Every rep gets the same pre-call report and co-pilot, and each call's numbers and next step land in the CRM where the owner can see them.",
    points: [
      "Owner, Manager and Rep roles",
      "Each rep sees their own calls; managers see all",
      "Every call's five numbers saved in the CRM",
    ],
  },
];

/** Hero picture: the four kinds of builder, revealed one by one. */
function AudienceList() {
  return (
    <div className={PANEL}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-[12px] gap-y-[4px]">
        <span className="text-[14px] font-semibold">Who Uses prepwon</span>
        <span className="ml text-[10.5px]">Four Kinds of Builder</span>
      </div>
      <ul className="m-[18px_0_0] flex list-none flex-col gap-[6px] p-0">
        {AUDIENCES.map((a, i) => (
          <li key={a.id}>
            <a
              href={`#${a.id}`}
              className={cn(
                REVEAL[i + 1],
                "flex items-center gap-[12px] rounded-[12px] p-[10px_12px] no-underline [border:1px_solid_rgba(241,236,246,.10)] hover:[border-color:rgba(242,184,154,.45)]",
              )}
            >
              <span className="flex size-[34px] flex-none items-center justify-center rounded-[9px] bg-[rgba(242,184,154,.12)] text-[#f2b89a]">
                <a.Icon aria-hidden="true" className="size-[17px]" strokeWidth={1.75} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[14.5px] font-semibold text-[#f3efe7]">{a.name}</span>
                <span className="text-[13px] text-[#9a96aa]">{a.line}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AudienceHero() {
  return (
    <section className="relative p-[76px_0_110px]">
      <div className="w grid grid-cols-[repeat(auto-fit,minmax(min(520px,100%),1fr))] items-center gap-[48px]">
        <div className="flex flex-col gap-[26px]">
          <h1 className="h1 up d1 m-0 font-serif text-[84px] leading-[.98] font-normal tracking-[-0.055em] max-[760px]:text-[52px]">
            Made for the People Who{" "}
            <span className="bg-[linear-gradient(100deg,#f2b89a_10%,#e9e2f2_90%)] bg-clip-text pr-[.06em] text-transparent italic [-webkit-background-clip:text]">
              Build.
            </span>
          </h1>
          <p className="up d2 m-0 max-w-[520px] text-[18px] leading-[1.6] text-[#9a96aa]">
            prepwon is for automation and AI agencies. Your prospects run dental offices, HVAC companies and law
            firms; prepwon researches each one before the call, so you know which questions to ask and which
            build to pitch.
          </p>
          <div className="up d3 flex flex-wrap gap-[12px]">
            <Link href="/start" className="b bp text-[#1e2033]">
              Join the Beta <span aria-hidden="true">→</span>
            </Link>
            <a href="#teams-story" className="b bg">
              See How Builders Use It
            </a>
          </div>
        </div>
        <div className="up d3 min-w-0">
          <AudienceList />
        </div>
      </div>
    </section>
  );
}

const REPS: [string, string, number][] = [
  ["Ana", "AR", 5],
  ["Ben", "BK", 4],
  ["Cara", "CM", 4],
  ["Dev", "DP", 3],
];

/** Agency sales teams: the owner's view of the week. */
function TeamWeek({ ind }: { ind: Industry }) {
  return (
    <div className={PANEL}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-[12px] gap-y-[4px]">
        <span className="text-[14px] font-semibold">Team Calls</span>
        <span className="ml text-[10.5px]">This Week</span>
      </div>
      <ul className="m-[16px_0_0] flex list-none flex-col gap-[8px] p-0">
        {REPS.map(([name, initials, calls], i) => (
          <li
            key={name}
            className={cn(
              REVEAL[i + 1],
              "flex flex-wrap items-center gap-x-[12px] gap-y-[6px] rounded-[12px] p-[10px_12px] [border:1px_solid_rgba(241,236,246,.10)]",
            )}
          >
            <span className="flex size-[32px] flex-none items-center justify-center rounded-full bg-[linear-gradient(160deg,#4a5288,#2c3258)] text-[12px] font-semibold">
              {initials}
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[14px] font-semibold">{name}</span>
              <span className="text-[12.5px] text-[#9a96aa]">
                {i === 0 ? `Next: ${ind.company}` : `${calls} calls · all reports read`}
              </span>
            </span>
            <span className="font-mono text-[12px] text-[#8fd1a6]">
              {calls}/{calls} Notes
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Automation and AI agencies: each likely gap with the kind of fix it usually needs. */
function GapCheck({ ind }: { ind: Industry }) {
  return (
    <div className={PANEL}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-[12px] gap-y-[4px]">
        <span className="text-[14px] font-semibold">Gaps to Confirm · {ind.company}</span>
        <span className="ml text-[10.5px]">{ind.label}</span>
      </div>
      <ul className="m-[14px_0_0] flex list-none flex-col gap-[8px] p-0">
        {ind.patterns.map((p, i) => (
          <li
            key={p.problem}
            className={cn(
              REVEAL[i + 1],
              "flex flex-col gap-[6px] rounded-[12px] p-[11px_14px]",
              p.found
                ? "[border:1px_solid_rgba(242,184,154,.5)] bg-[rgba(242,184,154,.08)]"
                : "[border:1px_solid_rgba(241,236,246,.10)]",
            )}
          >
            <span className="flex flex-wrap items-center justify-between gap-x-[10px] gap-y-[6px]">
              <span className="text-[14px] font-semibold">{p.problem}</span>
              <FixTag kind={p.fix.kind} />
            </span>
            <span className="text-[13px] text-[#9a96aa]">{p.fix.what}</span>
            <span className={cn("text-[12.5px]", p.found ? "text-[#f2b89a]" : "text-[#9a96aa]")}>
              {p.found ? `Seen on their site: ${p.found}` : "Ask on the call"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Voice AI agencies: what the report found about calls, and the questions that scope the agent. */
function VoiceScope({ ind }: { ind: Industry }) {
  const first = ind.patterns[0]!;
  const questions = [
    "Who answers the phone after hours?",
    "How many calls a month reach voicemail?",
    "Where should a booked call land: your calendar or your CRM?",
  ];
  return (
    <div className={PANEL}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-[12px] gap-y-[4px]">
        <span className="text-[14px] font-semibold">Scope the Agent · {ind.company}</span>
        <span className="ml text-[10.5px]">Before the Demo</span>
      </div>
      <div className="mt-[14px] rounded-[12px] p-[11px_14px] [border:1px_solid_rgba(242,184,154,.5)] bg-[rgba(242,184,154,.08)]">
        <span className="block text-[14px] font-semibold">{first.problem}</span>
        <span className="mt-[4px] block text-[12.5px] text-[#f2b89a]">
          {first.found ? `Seen on their site: ${first.found}` : "Ask on the call"}
        </span>
      </div>
      <p className="m-[14px_0_8px] text-[13px] text-[#9a96aa]">Questions for the call:</p>
      <ul className="m-0 flex list-none flex-col gap-[8px] p-0">
        {questions.map((q, i) => (
          <li
            key={q}
            className={cn(REVEAL[i + 1], "flex items-start gap-[10px] rounded-[12px] p-[10px_12px] text-[13.5px] [border:1px_solid_rgba(241,236,246,.10)]")}
          >
            <PhoneCall aria-hidden="true" className="mt-[2px] size-[14px] flex-none text-[#f2b89a]" strokeWidth={1.75} />
            <span>{q}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Fixed Steps or AI Step, as a small tag. */
function FixTag({ kind }: { kind: FixKind }) {
  const ai = kind === "AI Step";
  return (
    <span
      className={cn(
        "ml flex-none rounded-[6px] p-[3px_7px] text-[10px]",
        ai ? "bg-[rgba(233,226,242,.12)] text-[#e9e2f2]" : "bg-[rgba(143,209,166,.12)] text-[#8fd1a6]",
      )}
    >
      {kind}
    </span>
  );
}

const VISUALS = [GapCheck, VoiceScope, BriefReady, TeamWeek];

const STEPS: StoryStep[] = AUDIENCES.map((a, i) => ({
  Visual: VISUALS[i]!,
  text: (ind) => ({ time: a.name, title: a.title, body: a.body(ind) }),
}));

export function AudienceStory() {
  return (
    <ScrollStory
      id="teams-story"
      heading="Four Kinds of Builder."
      sub="One Booking, Seen by Each."
      pickerLabel="Their prospect:"
      steps={STEPS}
    />
  );
}

const KIND_CARDS = [
  {
    kind: "Fixed Steps",
    title: "Same Input, Same Result.",
    body: "Reminders, routing, follow-up sequences and keeping the CRM up to date. They run the same way every time, so they should never guess.",
  },
  {
    kind: "AI Step",
    title: "Where the Work Needs Judgment.",
    body: "Reading a free-text inquiry, writing a reply that answers it, sorting leads by what they asked for. AI goes in only where a rule can't decide.",
  },
  {
    kind: "Ask First",
    title: "What the Report Can't Find.",
    body: "Anything the research can't confirm becomes a question for the call, so the build you scope fixes the gap the owner cares about.",
  },
] as const;

const RUNS = ["Maria", "James", "Priya"];
const RUN_STEPS = ["Text", "Remind", "CRM"];

/** Three bookings go through the same three steps and come out the same. */
function SameEveryTime() {
  return (
    <div className="flex flex-col gap-[8px]">
      <div className="grid grid-cols-[1.25fr_repeat(3,1fr)] items-center px-[11px]">
        <span className="ml text-[10px]">Booking</span>
        {RUN_STEPS.map((step) => (
          <span key={step} className="ml text-center text-[10px]">
            {step}
          </span>
        ))}
      </div>
      {RUNS.map((name, row) => (
        <div
          key={name}
          data-run
          className="grid grid-cols-[1.25fr_repeat(3,1fr)] items-center rounded-[10px] p-[9px_11px] [border:1px_solid_rgba(241,236,246,.10)] bg-[rgba(241,236,246,.03)]"
        >
          <span className="text-[13px] leading-[24px] font-semibold">{name}</span>
          {RUN_STEPS.map((step, col) => (
            <span key={step} className="flex items-center">
              <span className="h-px flex-1 bg-[rgba(143,209,166,.3)]" />
              <span
                className={cn(`kf-t${row + 1}`, "flex size-[24px] flex-none items-center justify-center rounded-full bg-[rgba(143,209,166,.14)] text-[#8fd1a6]")}
                style={{ animationDelay: `${(col * 0.35).toFixed(2)}s` }}
              >
                <CheckIcon className="size-[13px]" strokeWidth={2.5} />
              </span>
              <span className={cn("h-px flex-1", col < 2 && "bg-[rgba(143,209,166,.3)]")} />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

const INQUIRIES = [
  { before: "Our AC died and ", key: "the baby can't sleep", after: ".", route: "Urgent", reply: "We can be there at 4 today." },
  { before: "What would a new unit ", key: "cost", after: "?", route: "Quote", reply: "Want a free estimate Friday?" },
];
const ROUTES = ["Urgent", "Quote", "Question"];

/** Two inquiries in the owner's customers' own words, each read, sorted and answered in turn. */
function ReadsAndSorts() {
  return (
    <div className="grid">
      {INQUIRIES.map((q, i) => (
        <div key={q.route} data-inquiry className={cn("flex flex-col justify-center gap-[12px] [grid-area:1/1]", `kf-q${i + 1}`, i > 0 && "opacity-0")}>
          <span className="max-w-[92%] self-start rounded-[12px_12px_12px_4px] bg-[#f3efe7] p-[8px_12px] text-[13px] leading-[1.4] text-[#1e2033]">
            {q.before}
            <span className="kf-key rounded-[4px] bg-[rgba(242,184,154,.6)] px-[2px]">{q.key}</span>
            {q.after}
          </span>
          <span className="grid grid-cols-3 gap-[6px]">
            {ROUTES.map((route) => (
              <span
                key={route}
                className={cn(
                  "rounded-[8px] p-[5px_0] text-center text-[12px] [border:1px_solid_rgba(241,236,246,.12)]",
                  route === q.route
                    ? "kf-route font-semibold text-[#f2b89a] [border-color:rgba(242,184,154,.7)] bg-[rgba(242,184,154,.14)]"
                    : "text-[#9a96aa]",
                )}
              >
                {route}
              </span>
            ))}
          </span>
          <span className="kf-reply max-w-[92%] self-end rounded-[12px_12px_4px_12px] p-[8px_12px] text-[13px] leading-[1.4] [border:1px_solid_rgba(241,236,246,.16)] bg-[rgba(241,236,246,.06)]">
            {q.reply}
          </span>
        </div>
      ))}
    </div>
  );
}

/** A figure the research couldn't confirm, asked on the call and filled in from the answer. */
function AskedOnTheCall() {
  return (
    <div className="flex flex-col gap-[12px]">
      <div className="kf-row flex items-center justify-between gap-[10px] rounded-[10px] p-[9px_12px] [border:1px_solid_rgba(143,209,166,.45)] bg-[rgba(143,209,166,.07)]">
        <span className="text-[13px] font-semibold">Missed Calls</span>
        <span data-answer className="grid text-right text-[13px]">
          <span className="kf-unknown text-[#9a96aa] opacity-0 [grid-area:1/1]">Not Found</span>
          <span className="kf-known font-semibold text-[#8fd1a6] [grid-area:1/1]">20 a Month</span>
        </span>
      </div>
      <span className="kf-ask max-w-[92%] self-start rounded-[12px_12px_12px_4px] bg-[rgba(242,184,154,.14)] p-[8px_12px] text-[13px] leading-[1.4] text-[#f2b89a]">
        How many calls a month go to voicemail?
      </span>
      <span className="kf-say max-w-[92%] self-end rounded-[12px_12px_4px_12px] bg-[#f3efe7] p-[8px_12px] text-[13px] leading-[1.4] text-[#1e2033]">
        Maybe twenty?
      </span>
    </div>
  );
}

const KIND_PICTURES = { "Fixed Steps": SameEveryTime, "AI Step": ReadsAndSorts, "Ask First": AskedOnTheCall };

/**
 * Not every gap needs AI: the three kinds of answer the report points to.
 * Their pictures play in a loop (globals.css, "Fix cards") and rest on the finished picture without motion.
 */
export function GapFirst() {
  return (
    <section className="p-[40px_0_110px]">
      <div className="w flex flex-col gap-[48px]">
        <Reveal>
          <h2 className="h2">
            Not Every Gap Needs AI.
            <br />
            <span>Find It First, Then Pick the Fix.</span>
          </h2>
        </Reveal>
        <Reveal stagger={0.1} className="grid grid-cols-1 gap-[16px] lg:grid-cols-3">
          {KIND_CARDS.map((c) => {
            const Picture = KIND_PICTURES[c.kind];
            return (
              <GlowCard
                key={c.kind}
                role="article"
                className="grid grid-cols-1 content-start gap-[22px] md:max-lg:grid-cols-2 md:max-lg:items-center"
                padding="24px"
              >
                <div
                  aria-hidden="true"
                  className="flex h-[208px] flex-col justify-center rounded-[14px] bg-[rgba(10,11,20,.45)] p-[16px] [border:1px_solid_rgba(241,236,246,.08)]"
                >
                  <Picture />
                </div>
                <div className="flex flex-col gap-[12px]">
                  <span className="ml text-[11px] text-[#f2b89a]">{c.kind}</span>
                  <h3 className="m-0 font-serif text-[26px] leading-[1.1] font-normal tracking-[-0.03em] lg:text-[24px]">{c.title}</h3>
                  <p className="m-0 text-pretty text-[15.5px] leading-[1.6] text-[#9a96aa]">{c.body}</p>
                </div>
              </GlowCard>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

/** A small picture for each kind of builder's card. */
function CardPicture({ id }: { id: string }) {
  const row = "flex items-center gap-[10px] rounded-[10px] p-[8px_10px] text-[12.5px] [border:1px_solid_rgba(241,236,246,.10)]";
  if (id === "agencies")
    return (
      <div className="flex flex-col gap-[6px]">
        {(
          [
            ["Missed Calls", "Fixed Steps"],
            ["Slow Replies", "AI Step"],
            ["No Rebooking", "Fixed Steps"],
          ] as const
        ).map(([gap, kind]) => (
          <div key={gap} className={cn(row, "justify-between")}>
            <span className="font-semibold">{gap}</span>
            <FixTag kind={kind} />
          </div>
        ))}
      </div>
    );
  if (id === "voice")
    return (
      <div className="flex flex-col gap-[6px]">
        {(
          [
            ["After 6 PM", "Voicemail"],
            ["Busy Line", "Missed"],
            ["Booking Asked", "Call Back"],
          ] as const
        ).map(([when, what]) => (
          <div key={when} className={cn(row, "justify-between")}>
            <span className="flex items-center gap-[8px] font-semibold">
              <PhoneCall aria-hidden="true" className="size-[13px] text-[#f2b89a]" strokeWidth={1.75} />
              {when}
            </span>
            <span className="font-mono text-[11.5px] text-[#9a96aa]">{what}</span>
          </div>
        ))}
      </div>
    );
  if (id === "solo")
    return (
      <div className="flex gap-[10px] rounded-[12px] p-[12px] [border:1px_solid_rgba(241,236,246,.10)]">
        <LogoTile src="/logos/slack.svg" alt="Slack" size={20} />
        <div className="flex min-w-0 flex-col gap-[6px] text-[12.5px]">
          <span>
            <b className="font-semibold">prepwon</b> <span className="font-mono text-[11px] text-[#9a96aa]">09:09</span>
          </span>
          <span>Pre-call report ready, Thursday 10:30.</span>
          <span className="[border-left:2px_solid_#f2b89a] pl-[8px] text-[#9a96aa]">
            First question: how many calls a month go to voicemail?
          </span>
        </div>
      </div>
    );
  return (
    <div className="flex flex-col gap-[6px]">
      {REPS.slice(0, 3).map(([name, initials, calls]) => (
        <div key={name} className={row}>
          <span className="flex size-[26px] flex-none items-center justify-center rounded-full bg-[linear-gradient(160deg,#4a5288,#2c3258)] text-[11px] font-semibold">
            {initials}
          </span>
          <span className="flex-1 font-semibold">{name}</span>
          <span className="font-mono text-[11.5px] text-[#8fd1a6]">
            {calls}/{calls} Notes
          </span>
        </div>
      ))}
    </div>
  );
}

/** What each kind of builder gets, as cards with a small picture each. */
export function AudienceCards() {
  return (
    <section className="p-[40px_0_130px]">
      <div className="w flex flex-col gap-[48px]">
        <Reveal>
          <h2 className="h2">
            Made for Builders.
            <br />
            <span>Pick What Fits Your Agency.</span>
          </h2>
        </Reveal>
        <Reveal stagger={0.08} className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
          {AUDIENCES.map((a) => (
            <GlowCard
              key={a.id}
              id={a.id}
              role="article"
              padding="24px"
              className="grid scroll-mt-[90px] grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-[22px]"
            >
              <div className="flex flex-col justify-center rounded-[14px] bg-[rgba(10,11,20,.45)] p-[14px] [border:1px_solid_rgba(241,236,246,.08)]">
                <CardPicture id={a.id} />
              </div>
              <div className="flex flex-col gap-[14px]">
                <div className="flex items-center gap-[12px]">
                  <span className="flex size-[38px] flex-none items-center justify-center rounded-[11px] bg-[rgba(242,184,154,.12)] text-[#f2b89a]">
                    <a.Icon aria-hidden="true" className="size-[19px]" strokeWidth={1.75} />
                  </span>
                  <h3 className="m-0 font-serif text-[26px] leading-[1.1] font-normal tracking-[-0.03em]">{a.name}</h3>
                </div>
                <p className="m-0 text-[15px] leading-[1.55] text-[#9a96aa]">{a.line}.</p>
                <ul className="m-0 flex list-none flex-col gap-[9px] p-0 text-[15px]">
                  {a.points.map((point) => (
                    <li key={point} className="flex items-start gap-[10px]">
                      <Check />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlowCard>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/** Otaku Solutions built it for its own calls first. */
export function OwnCalls() {
  return (
    <section className="p-[0_0_40px]">
      <div className="w">
        <div className="pn flex flex-wrap items-center justify-between gap-[28px] p-[36px] max-[760px]:p-[24px]">
          <div className="flex max-w-[700px] flex-col gap-[10px]">
            <span className="ml text-[11px] text-[#f2b89a]">Built in Use</span>
            <h2 className="m-0 font-serif text-[36px] leading-[1.1] font-normal tracking-[-0.03em]">
              Built for Our Own Sales Calls First.
            </h2>
            <p className="m-0 text-[16.5px] leading-[1.6] text-[#9a96aa]">
              Otaku Solutions built prepwon to prepare its own discovery calls and uses it on every one of them.
              Otaku Solutions is a technology firm that educates, consults, and develops internal tools and
              automated workflows for businesses and organizations.
            </p>
          </div>
          <a className="b bg" href="https://otakusolutions.io">
            About Otaku Solutions
          </a>
        </div>
      </div>
    </section>
  );
}
