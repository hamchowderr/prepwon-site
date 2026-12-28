import { CalendarCheck, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { IndustryIcon } from "@/components/guides/guide";
import { PANEL } from "@/components/home/story";
import { Closing } from "@/components/home/closing";
import { HeroBackdrop } from "@/components/home/hero";
import { SiteShell } from "@/components/site/shell";
import { GUIDES_HREF } from "@/lib/guide-links";
import { GUIDES, guideHref, SECTIONS, STARTER_GUIDES } from "@/lib/guides";
import { cn } from "@/lib/utils";
import { GlowCard, Reveal } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "Discovery Call Guides for Builders",
  alternates: { canonical: GUIDES_HREF },
  description:
    "Guides for automation and AI agencies: what to ask a business owner in 17 industries, and how to find a first client.",
};

const CARD =
  "flex h-full flex-col gap-[14px] transition-colors duration-200 [border-color:rgba(241,236,246,.12)] group-hover:[border-color:rgba(242,184,154,.5)]";

type CardProps = { href: string; Icon: LucideIcon; name: string; line: string; action: string; lit?: boolean };

function GuideCard({ href, Icon, name, line, action, lit = false }: CardProps) {
  return (
    <Link href={href} className="group block h-full rounded-[18px] no-underline">
      <GlowCard
        className={cn(CARD, lit && "bg-[linear-gradient(150deg,rgba(242,184,154,.24),rgba(22,23,42,.7))]")}
        padding="24px 24px 22px"
        surface={lit ? "transparent" : "rgba(22,23,42,.6)"}
        shadow="none"
      >
        <span className="flex items-center gap-[14px]">
          <IndustryIcon Icon={Icon} />
          <h3 className="m-0 font-serif text-[28px] leading-[1.1] font-normal tracking-[-0.03em] text-[#f3efe7]">{name}</h3>
        </span>
        <p className="m-0 text-[15px] leading-[1.55] text-[#c9c5d4]">{line}</p>
        <span className="mt-auto text-[14.5px] font-semibold text-[#f2b89a]">
          {action}{" "}
          <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-[3px]">
            →
          </span>
        </span>
      </GlowCard>
    </Link>
  );
}

export default function GuidesPage() {
  return (
    <SiteShell tone="night" current={GUIDES_HREF} before={<HeroBackdrop />}>
      <section className="relative p-[76px_0_90px]">
        <div className="w grid grid-cols-[repeat(auto-fit,minmax(min(480px,100%),1fr))] items-center gap-[48px]">
          <div className="flex flex-col gap-[26px]">
            <h1 className="h1 up d1 m-0 font-serif text-[84px] leading-[.98] font-normal tracking-[-0.055em] max-[760px]:text-[52px]">
              Know What to Ask{" "}
              <span className="bg-[linear-gradient(100deg,#f2b89a_10%,#e9e2f2_90%)] bg-clip-text pr-[.06em] text-transparent italic [-webkit-background-clip:text]">
                First.
              </span>
            </h1>
            <p className="up d2 m-0 max-w-[520px] text-[18px] leading-[1.6] text-[#c9c5d4]">
              One guide for each of {GUIDES.length} industries. Each has the same five sections: what to ask the owner,
              what a strong answer sounds like, and where to look when you hear a weak one.
            </p>
            <div className="up d3 flex flex-wrap gap-[12px]">
              <a href="#industries" className="b bp text-[#1e2033]">
                Pick an Industry <span aria-hidden="true">↓</span>
              </a>
              <a href="#new-builders" className="b bg">
                No Clients Yet?
              </a>
            </div>
          </div>
          <div className={cn(PANEL, "up d3 min-w-0")}>
            <span className="text-[14px] font-semibold">In Every Guide</span>
            <ol className="m-[18px_0_0] flex list-none flex-col gap-[6px] p-0">
              {SECTIONS.map(({ id, topic, covers }, i) => (
                <li key={id} className="flex items-center gap-[14px] rounded-[12px] p-[10px_12px] [border:1px_solid_rgba(241,236,246,.10)]">
                  <span className="flex size-[34px] flex-none items-center justify-center rounded-[9px] bg-[rgba(242,184,154,.12)] font-serif text-[19px] text-[#f2b89a]">
                    {i + 1}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-[14.5px] font-semibold text-[#f3efe7]">{topic}</span>
                    <span className="text-[13px] leading-[1.4] text-[#9a96aa]">{covers}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section id="industries" className="scroll-mt-[90px] [border-top:1px_solid_rgba(241,236,246,.10)] p-[90px_0] max-[760px]:p-[64px_0]">
        <div className="w flex flex-col gap-[36px]">
          <Reveal>
            <h2 className="h2 text-[56px] max-[760px]:text-[42px]">
              Pick Your Prospect&apos;s <span className="italic">Industry.</span>
            </h2>
          </Reveal>
          <ul className="m-0 grid list-none gap-[14px] p-0 min-[640px]:grid-cols-2 min-[1000px]:grid-cols-3">
            {GUIDES.map((guide, i) => (
              <li key={guide.slug}>
                <Reveal className="h-full" delay={(i % 3) * 0.08}>
                  <GuideCard
                    href={guideHref(guide)}
                    Icon={guide.icon}
                    name={guide.industry}
                    line={`“${guide.questions[0]!.ask}”`}
                    action={`Read the ${guide.industry} Guide`}
                  />
                </Reveal>
              </li>
            ))}
            <li>
              <Reveal className="h-full" delay={0.16}>
                <GuideCard
                  lit
                  href="/start"
                  Icon={CalendarCheck}
                  name="Your Next Prospect"
                  line="prepwon researches the business that booked with you and writes a report with the questions worth asking."
                  action="Join the Beta"
                />
              </Reveal>
            </li>
          </ul>
        </div>
      </section>
      <section id="new-builders" className="scroll-mt-[90px] [border-top:1px_solid_rgba(241,236,246,.10)] p-[90px_0] max-[760px]:p-[64px_0]">
        <div className="w flex flex-col gap-[36px]">
          <Reveal>
            <h2 className="h2 text-[56px] max-[760px]:text-[42px]">
              Before Your <span className="italic">First Client.</span>
            </h2>
          </Reveal>
          <ul className="m-0 grid list-none gap-[14px] p-0 min-[1000px]:grid-cols-3">
            {STARTER_GUIDES.map((guide, i) => (
              <li key={guide.slug}>
                <Reveal className="h-full" delay={i * 0.08}>
                  <GuideCard href={guideHref(guide)} Icon={guide.icon} name={guide.name} line={`${guide.title} ${guide.end}`} action="Read the Guide" />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Closing />
    </SiteShell>
  );
}
