import { Check, Search, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { PANEL } from "@/components/home/story";
import type { Guide, GuideQuestion } from "@/lib/guides";
import { cn } from "@/lib/utils";

/** A number's published source, inside a sentence. */
export function Cite({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-[#f2b89a]! underline decoration-[rgba(242,184,154,.45)] underline-offset-[4px] hover:decoration-[#f2b89a]">
      {children}
    </a>
  );
}

/** The guide's questions as a card; each row jumps to its question. */
export function QuestionList({ guide, onPage = false }: { guide: Guide; onPage?: boolean }) {
  return (
    <div className={PANEL}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-[12px] gap-y-[4px]">
        <span className="text-[14px] font-semibold">Before You Suggest Anything</span>
        <span className="ml text-[10.5px]">{guide.industry}</span>
      </div>
      <ol className="m-[18px_0_0] flex list-none flex-col gap-[6px] p-0">
        {guide.questions.map((q, i) => (
          <li key={q.id}>
            <a
              href={`${onPage ? "" : guide.href}#${q.id}`}
              className="flex items-center gap-[14px] rounded-[12px] p-[10px_12px] no-underline transition-colors duration-200 [border:1px_solid_rgba(241,236,246,.10)] hover:[border-color:rgba(242,184,154,.45)]"
            >
              <span className="flex size-[34px] flex-none items-center justify-center rounded-[9px] bg-[rgba(242,184,154,.12)] font-serif text-[19px] text-[#f2b89a]">
                {i + 1}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[14.5px] font-semibold text-[#f3efe7]">{q.topic}</span>
                <span className="text-[13px] leading-[1.4] text-[#9a96aa]">{q.ask}</span>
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

/** One question: the words to say and why on the left, a picture of the number on the right, then what to listen for. */
export function QuestionSection({
  question,
  number,
  figure,
  children,
}: {
  question: GuideQuestion;
  number: number;
  figure: React.ReactNode;
  children: React.ReactNode;
}) {
  const answers = ANSWERS.filter((a) => question[a.key]);
  return (
    <section id={question.id} className="scroll-mt-[90px] [border-top:1px_solid_rgba(241,236,246,.10)] p-[90px_0] max-[760px]:p-[64px_0]">
      <div className="w flex flex-col gap-[36px]">
        <div className="grid items-center gap-[36px] min-[900px]:grid-cols-[1.25fr_1fr] min-[900px]:gap-[64px]">
          <div className="flex min-w-0 flex-col gap-[20px]">
            <h2 className="m-0 text-[15px] font-semibold text-[#f2b89a]">
              {number}. {question.topic}
            </h2>
            <p className="h2 text-[46px] leading-[1.08]! max-[760px]:text-[34px]">“{question.ask}”</p>
            <div className="flex max-w-[620px] flex-col gap-[14px] text-[17px] leading-[1.65] text-[#c9c5d4] [&_p]:m-0">{children}</div>
          </div>
          <div className="min-w-0">{figure}</div>
        </div>
        <dl className={cn("m-0 grid gap-[12px]", answers.length === 3 ? "min-[900px]:grid-cols-3" : "min-[900px]:grid-cols-2")}>
          {answers.map(({ key, label, Icon, tint }) => (
            <div key={key} className="flex flex-col gap-[10px] rounded-[14px] p-[18px_20px] [border:1px_solid_rgba(241,236,246,.10)] bg-[rgba(22,23,42,.6)]">
              <dt className="flex items-center gap-[10px] text-[14.5px] font-semibold">
                <span className={cn("flex size-[28px] flex-none items-center justify-center rounded-[8px]", tint)}>
                  <Icon aria-hidden="true" className="size-[15px]" strokeWidth={2} />
                </span>
                {label}
              </dt>
              <dd className="m-0 text-[15px] leading-[1.6] text-[#c9c5d4]">{question[key]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Where every number in the guide was published. */
export function Sources({ guide }: { guide: Guide }) {
  return (
    <section className="[border-top:1px_solid_rgba(241,236,246,.10)] p-[72px_0]">
      <div className="w flex flex-col gap-[24px]">
        <h2 className="h2 text-[34px]!">Sources</h2>
        <ul className="m-0 grid list-none gap-[12px] p-0 min-[760px]:grid-cols-2">
          {guide.sources.map((s) => (
            <li key={s.href} className="flex flex-col gap-[6px] rounded-[14px] p-[16px_18px] [border:1px_solid_rgba(241,236,246,.10)]">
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
      <div className="w flex flex-col items-center gap-[24px] text-center">
        <h2 className="h2 text-[68px] max-[760px]:text-[42px]">
          Walk In With the
          <br />
          <span className="italic">Questions Ready.</span>
        </h2>
        <p className="m-0 max-w-[600px] text-[17px] leading-[1.6] text-[#c9c5d4]">
          prepwon does this preparation when a prospect books with you. It researches their business and the
          problems their industry usually has, then writes a pre-call report with the questions worth asking. The
          call confirms or corrects it.
        </p>
        <div className="flex flex-wrap justify-center gap-[12px]">
          <Link href="/start" className="b bp text-[#1e2033]">
            Join the Beta <span aria-hidden="true">→</span>
          </Link>
          <Link href="/product" className="b bg">
            See How It Works
          </Link>
        </div>
        <p className="m-0 text-[14.5px] text-[#9a96aa]">Free during the beta. We email you when your spot opens.</p>
      </div>
    </section>
  );
}
