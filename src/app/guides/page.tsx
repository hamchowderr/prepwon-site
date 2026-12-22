import type { Metadata } from "next";
import Link from "next/link";
import { QuestionList } from "@/components/guides/guide";
import { Closing } from "@/components/home/closing";
import { HeroBackdrop } from "@/components/home/hero";
import { SiteShell } from "@/components/site/shell";
import { GUIDES, GUIDES_HREF } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Discovery Call Guides for Builders",
  alternates: { canonical: GUIDES_HREF },
  description:
    "Guides for automation and AI agencies: what to ask a business owner, by industry, before you suggest a fix.",
};

export default function GuidesPage() {
  return (
    <SiteShell tone="night" current={GUIDES_HREF} before={<HeroBackdrop />}>
      {GUIDES.map((guide, i) => (
        <section key={guide.href} className="relative p-[76px_0_110px]">
          <div className="w grid grid-cols-[repeat(auto-fit,minmax(min(520px,100%),1fr))] items-center gap-[48px]">
            <div className="flex flex-col gap-[26px]">
              {i === 0 ? (
                <>
                  <h1 className="h1 up d1 m-0 font-serif text-[84px] leading-[.98] font-normal tracking-[-0.055em] max-[760px]:text-[52px]">
                    Know What to Ask{" "}
                    <span className="bg-[linear-gradient(100deg,#f2b89a_10%,#e9e2f2_90%)] bg-clip-text pr-[.06em] text-transparent italic [-webkit-background-clip:text]">
                      First.
                    </span>
                  </h1>
                  <p className="up d2 m-0 max-w-[520px] text-[18px] leading-[1.6] text-[#9a96aa]">
                    Each guide covers one industry: the questions to ask the owner, and the answers that tell you
                    where the gap is.
                  </p>
                </>
              ) : null}
              <div className="up d3 flex flex-col items-start gap-[18px]">
                <h2 className="m-0 font-serif text-[32px] leading-[1.15] font-normal tracking-[-0.03em]">{guide.title}</h2>
                <Link href={guide.href} className="b bp text-[#1e2033]">
                  Read the {guide.industry} Guide <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="up d3 min-w-0">
              <QuestionList guide={guide} />
            </div>
          </div>
        </section>
      ))}
      <Closing />
    </SiteShell>
  );
}
