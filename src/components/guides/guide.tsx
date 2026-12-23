import { Check, type LucideIcon, Search, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { GuideFigure } from "@/components/guides/figures";
import { PANEL } from "@/components/home/story";
import { SECTIONS } from "@/lib/guides";
import type { Guide } from "@/lib/guides/types";
import { cn } from "@/lib/utils";
import { DawnLight, Reveal, StarLink } from "@/components/site/motion";

/** Guide text, with each `[words](key)` linked to that source. */
export function Cited({ guide, text }: { guide: Guide; text: string }) {
  return text.split(/(\[[^\]]+\]\(\w+\))/).map((part, i) => {
    const cite = /^\[([^\]]+)\]\((\w+)\)$/.exec(part);
    if (!cite) return part;
    const source = guide.sources.find((s) => s.key === cite[2]);
    if (!source) throw new Error(`${guide.slug} cites "${cite[2]}", which is not in its sources`);
    return (
      <a key={i} href={source.href} className="text-[#f2b89a]! underline decoration-[rgba(242,184,154,.45)] underline-offset-[4px] hover:decoration-[#f2b89a]">
        {cite[1]}
      </a>
    );
  });
}

/** An industry's icon in its tile. */
export function IndustryIcon({ Icon }: { Icon: LucideIcon }) {
  return (
    <span className="flex size-[44px] flex-none items-center justify-center rounded-[12px] bg-[rgba(242,184,154,.12)] text-[#f2b89a] [border:1px_solid_rgba(242,184,154,.22)]">
      <Icon aria-hidden="true" className="size-[22px]" strokeWidth={1.6} />
    </span>
  );
}

/** The guide's questions as a card; each row jumps to its question. */
export function QuestionList({ guide }: { guide: Guide }) {
  return (
    <div className={PANEL}>
      <span className="text-[14px] font-semibold">Before You Suggest Anything</span>
      <ol className="m-[18px_0_0] flex list-none flex-col gap-[6px] p-0">
        {SECTIONS.map((section, i) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="flex items-center gap-[14px] rounded-[12px] p-[10px_12px] no-underline transition-colors duration-200 [border:1px_solid_rgba(241,236,246,.10)] hover:[border-color:rgba(242,184,154,.45)]"
            >
              <span className="flex size-[34px] flex-none items-center justify-center rounded-[9px] bg-[rgba(242,184,154,.12)] font-serif text-[19px] text-[#f2b89a]">
                {i + 1}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[14.5px] font-semibold text-[#f3efe7]">{section.topic}</span>
                <span className="text-[13px] leading-[1.4] text-[#9a96aa]">{guide.questions[i]!.ask}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

const ANSWERS = [
  { key: "strong", label: "A Strong Answer", Icon: Check, tint: "bg-[rgba(143,209,166,.12)] text-[#8fd1a6]" },
  { key: "deeper", label: "Dig Deeper If You Hear", Icon: TriangleAlert, tint: "bg-[rgba(253,204,92,.12)] text-[#fdcc5c]" },
  { key: "look", label: "Where to Look First", Icon: Search, tint: "bg-[rgba(242,184,154,.12)] text-[#f2b89a]" },
] as const;

/** One section: the words to say, why, and what to listen for on the left, with a picture on the right. */
export function QuestionSection({ guide, index }: { guide: Guide; index: number }) {
  const section = SECTIONS[index]!;
  const question = guide.questions[index]!;
  return (
    <section id={section.id} className="scroll-mt-[90px] [border-top:1px_solid_rgba(241,236,246,.10)] p-[90px_0] max-[760px]:p-[64px_0]">
      <div className="w grid items-center gap-[36px] min-[900px]:grid-cols-[1.25fr_1fr] min-[900px]:gap-[64px]">
        <div className="flex min-w-0 flex-col gap-[20px]">
          <h2 className="m-0 text-[15px] font-semibold text-[#f2b89a]">
            {index + 1}. {section.topic}
          </h2>
          <p className="h2 text-[46px] leading-[1.08]! max-[760px]:text-[34px]">“{question.ask}”</p>
          <div className="flex max-w-[620px] flex-col gap-[14px] text-[17px] leading-[1.65] text-[#c9c5d4] [&_p]:m-0">
            {question.body.map((text) => (
              <p key={text}>
                <Cited guide={guide} text={text} />
              </p>
            ))}
          </div>
          <dl className="m-[8px_0_0] flex max-w-[620px] flex-col">
            {ANSWERS.map(({ key, label, Icon, tint }) => (
              <div
                key={key}
                className="grid gap-x-[20px] gap-y-[6px] p-[14px_0] [border-top:1px_solid_rgba(241,236,246,.12)] min-[560px]:grid-cols-[210px_1fr]"
              >
                <dt className="flex items-center gap-[10px] self-start text-[14.5px] leading-[28px] font-semibold">
                  <span className={cn("flex size-[28px] flex-none items-center justify-center rounded-[8px]", tint)}>
                    <Icon aria-hidden="true" className="size-[15px]" strokeWidth={2} />
                  </span>
                  {label}
                </dt>
                <dd className="m-0 text-[15.5px] leading-[1.6] text-[#c9c5d4] min-[560px]:pt-[2px] max-[559px]:pl-[38px]">{question[key]}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Reveal className="min-w-0">
          <GuideFigure figure={question.figure} />
        </Reveal>
      </div>
    </section>
  );
}

/** After the questions: how to choose the fix, and what to watch with the price. */
export function PickTheFix({ guide }: { guide: Guide }) {
  return (
    <section className="[border-top:1px_solid_rgba(241,236,246,.10)] p-[90px_0] max-[760px]:p-[64px_0]">
      <div className="w grid gap-[24px] min-[900px]:grid-cols-[1fr_1.25fr] min-[900px]:gap-[64px]">
        <Reveal>
          <h2 className="h2 text-[56px] max-[760px]:text-[42px]">
            Then Pick <span className="italic">the Fix.</span>
          </h2>
        </Reveal>
        <div className="flex max-w-[620px] flex-col gap-[14px] text-[17px] leading-[1.65] text-[#c9c5d4] [&_p]:m-0">
          {guide.fix.map((text) => (
            <p key={text}>
              <Cited guide={guide} text={text} />
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Where every number in the guide was published. */
export function Sources({ guide }: { guide: Guide }) {
  return (
    <section className="[border-top:1px_solid_rgba(241,236,246,.10)] p-[72px_0]">
      <div className="w flex flex-col gap-[24px]">
        <Reveal>
          <h2 className="h2 text-[34px]!">Sources</h2>
        </Reveal>
        <ul className="m-0 flex list-none flex-col gap-[12px] p-0">
          {guide.sources.map((s) => (
            <li key={s.href} className="grid items-baseline gap-x-[32px] gap-y-[6px] rounded-[14px] p-[16px_20px] min-[900px]:grid-cols-2 [border:1px_solid_rgba(241,236,246,.10)]">
              <a href={s.href} className="text-[15px] font-semibold underline decoration-[rgba(241,236,246,.3)] underline-offset-[4px]">
                {s.name}
              </a>
              <span className="text-[14px] leading-[1.5] text-[#9a96aa]">{s.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The guide's end: what prepwon does, with the way in. */
export function GuideClosing() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(50%_70%_at_50%_100%,rgba(242,184,154,.22),transparent_70%)] p-[120px_0]">
      <DawnLight />
      <div className="w relative flex flex-col items-center gap-[24px] text-center">
        <Reveal>
          <h2 className="h2 text-[68px] max-[760px]:text-[42px]">
            Walk In With the
            <br />
            <span className="italic">Questions Ready.</span>
          </h2>
        </Reveal>
        <p className="m-0 max-w-[600px] text-[17px] leading-[1.6] text-[#c9c5d4]">
          prepwon does this preparation when a prospect books with you. It researches their business and the
          problems their industry usually has, then writes a pre-call report with the questions worth asking. The
          call confirms or corrects it.
        </p>
        <div className="flex flex-wrap justify-center gap-[12px]">
          <StarLink href="/start">
            Join the Beta <span aria-hidden="true">→</span>
          </StarLink>
          <Link href="/product" className="b bg">
            See How It Works
          </Link>
        </div>
        <p className="m-0 text-[14.5px] text-[#f1ecf6]">Free during the beta. We email you when your spot opens.</p>
      </div>
    </section>
  );
}
