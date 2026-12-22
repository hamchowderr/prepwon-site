import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideClosing, IndustryIcon, PickTheFix, QuestionList, QuestionSection, Sources } from "@/components/guides/guide";
import { HeroBackdrop } from "@/components/home/hero";
import { SiteShell } from "@/components/site/shell";
import { GUIDES_HREF } from "@/lib/guide-links";
import { GUIDES, guideHref, SECTIONS } from "@/lib/guides";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

async function findGuide(params: Props["params"]) {
  const { slug } = await params;
  return GUIDES.find((g) => g.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await findGuide(params);
  return { title: guide.title, alternates: { canonical: guideHref(guide) }, description: guide.description };
}

/** Every guide, in the same sections. Only the words, numbers and sources differ. */
export default async function GuidePage({ params }: Props) {
  const guide = await findGuide(params);
  return (
    <SiteShell tone="night" current={GUIDES_HREF} before={<HeroBackdrop />}>
      <article>
        <section className="relative p-[76px_0_110px] max-[760px]:pb-[64px]">
          <div className="w grid grid-cols-[repeat(auto-fit,minmax(min(520px,100%),1fr))] items-center gap-[48px]">
            <div className="flex flex-col gap-[24px]">
              <p className="up d1 m-0 flex items-center gap-[14px] text-[17px] font-semibold text-[#f3efe7]">
                <IndustryIcon Icon={guide.icon} />
                {guide.industry}
              </p>
              <h1 className="h1 up d1 m-0 font-serif text-[68px] leading-[1] font-normal tracking-[-0.05em] max-[760px]:text-[44px]!">
                {guide.title}{" "}
                <span className="bg-[linear-gradient(100deg,#f2b89a_10%,#e9e2f2_90%)] bg-clip-text pr-[.06em] text-transparent italic [-webkit-background-clip:text]">
                  Before You Suggest Anything.
                </span>
              </h1>
              <div className="up d2 flex max-w-[540px] flex-col gap-[14px] text-[18px] leading-[1.6] text-[#c9c5d4] [&_p]:m-0">
                <p>{guide.intro}</p>
                <p className="text-[16px] text-[#9a96aa]">
                  These five questions tell you which one you&apos;re looking at. They come from talks and interviews
                  with {guide.heardFrom} and the people who advise them, checked against published numbers where we
                  could find them.
                </p>
              </div>
            </div>
            <div className="up d3 min-w-0">
              <QuestionList guide={guide} />
            </div>
          </div>
        </section>
        {SECTIONS.map((section, i) => (
          <QuestionSection key={section.id} guide={guide} index={i} />
        ))}
        <PickTheFix guide={guide} />
        <Sources guide={guide} />
      </article>
      <GuideClosing />
    </SiteShell>
  );
}
