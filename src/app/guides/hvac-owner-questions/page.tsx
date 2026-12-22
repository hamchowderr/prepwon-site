import type { Metadata } from "next";
import { BookedCalls, OneNumber, PlansOffered, QuotesSold, TwoSales } from "@/components/guides/figures";
import { Cite, GuideClosing, QuestionList, QuestionSection, Sources } from "@/components/guides/guide";
import { HeroBackdrop } from "@/components/home/hero";
import { SiteShell } from "@/components/site/shell";
import { GUIDES_HREF, HVAC_GUIDE } from "@/lib/guides";

export const metadata: Metadata = {
  title: HVAC_GUIDE.title,
  alternates: { canonical: HVAC_GUIDE.href },
  description: HVAC_GUIDE.description,
};

const [survey, booking, plans, profit] = HVAC_GUIDE.sources.map((s) => s.href) as [string, string, string, string];
const [split, calls, quotes, slow, tried] = HVAC_GUIDE.questions as [
  (typeof HVAC_GUIDE.questions)[number],
  (typeof HVAC_GUIDE.questions)[number],
  (typeof HVAC_GUIDE.questions)[number],
  (typeof HVAC_GUIDE.questions)[number],
  (typeof HVAC_GUIDE.questions)[number],
];

export default function HvacGuidePage() {
  return (
    <SiteShell tone="night" current={GUIDES_HREF} before={<HeroBackdrop />}>
      <article>
        <section className="relative p-[76px_0_110px] max-[760px]:pb-[64px]">
          <div className="w grid grid-cols-[repeat(auto-fit,minmax(min(520px,100%),1fr))] items-center gap-[48px]">
            <div className="flex flex-col gap-[24px]">
              <h1 className="h1 up d1 m-0 font-serif text-[68px] leading-[1] font-normal tracking-[-0.05em] max-[760px]:text-[44px]!">
                Five Questions to Ask an HVAC Owner{" "}
                <span className="bg-[linear-gradient(100deg,#f2b89a_10%,#e9e2f2_90%)] bg-clip-text pr-[.06em] text-transparent italic [-webkit-background-clip:text]">
                  Before You Suggest Anything.
                </span>
              </h1>
              <div className="up d2 flex max-w-[540px] flex-col gap-[14px] text-[18px] leading-[1.6] text-[#c9c5d4] [&_p]:m-0">
                <p>
                  An AI receptionist is an easy first thing to offer an HVAC owner. Missed calls may be the problem.
                  So may unsold quotes, empty weeks in October, or a phone tool the owner already pays for and
                  doesn&apos;t trust.
                </p>
                <p className="text-[16px] text-[#9a96aa]">
                  These five questions tell you which one you&apos;re looking at. They come from nine talks and
                  interviews with HVAC owners and the people who advise them, checked against published surveys where
                  we could find one.
                </p>
              </div>
            </div>
            <div className="up d3 min-w-0">
              <QuestionList guide={HVAC_GUIDE} onPage />
            </div>
          </div>
        </section>

        <QuestionSection question={split} number={1} figure={<TwoSales />}>
          <p>
            An HVAC company sells two very different things. The average residential service ticket is{" "}
            <Cite href={survey}>$390</Cite>. A new system costs thousands and is usually sold in the home, with a
            quote. Find out which side you&apos;re talking about before you use any number.
          </p>
        </QuestionSection>

        <QuestionSection question={calls} number={2} figure={<BookedCalls />}>
          <p>Then ask: “Out of ten people who call needing work, how many get booked?”</p>
          <p>
            ServiceTitan looked at more than 3,000 trade businesses on its software in June 2022. HVAC companies
            booked <Cite href={booking}>38% of calls</Cite>.
          </p>
        </QuestionSection>

        <QuestionSection question={quotes} number={3} figure={<QuotesSold />}>
          <p>
            The second half matters most. In a survey of more than 1,000 contractors, residential companies closed{" "}
            <Cite href={survey}>45% on average</Cite>. At that rate, a company that quotes 20 systems a month sells
            9. Ask what happened to the other 11.
          </p>
        </QuestionSection>

        <QuestionSection question={slow} number={4} figure={<PlansOffered />}>
          <p>
            Trucks, rent and office pay continue when crews have no work. Idle crews in slow months came up more
            than any other problem in the talks we studied.
          </p>
          <p>
            Maintenance plans are a common answer: <Cite href={plans}>72% of 100 contractors</Cite> in one survey
            offered them. Offering a plan and booking the visits are separate jobs, so ask about both.
          </p>
        </QuestionSection>

        <QuestionSection question={tried} number={5} figure={<OneNumber />}>
          <p>
            Ask this before you describe anything you build. One adviser told of a client who dropped full AI call
            answering after a couple of months, because the results weren&apos;t as good as the reports said. An
            owner with a story like that will hear your pitch through it.
          </p>
        </QuestionSection>

        <section className="[border-top:1px_solid_rgba(241,236,246,.10)] p-[90px_0] max-[760px]:p-[64px_0]">
          <div className="w grid gap-[24px] min-[900px]:grid-cols-[1fr_1.25fr] min-[900px]:gap-[64px]">
            <h2 className="h2 text-[56px] max-[760px]:text-[42px]">
              Then Pick <span className="italic">the Fix.</span>
            </h2>
            <div className="flex max-w-[620px] flex-col gap-[14px] text-[17px] leading-[1.65] text-[#c9c5d4] [&_p]:m-0">
              <p>
                By now you have a good idea which sale has the gap, what the owner has tried, and which numbers they
                don&apos;t track. Suggest one fix for one gap, in the owner&apos;s own numbers.
              </p>
              <p>
                Be careful with price. Average net profit in the trade is about <Cite href={profit}>6%</Cite>, so a
                fee that looks small to you may not look small to them.
              </p>
            </div>
          </div>
        </section>

        <Sources guide={HVAC_GUIDE} />
      </article>
      <GuideClosing />
    </SiteShell>
  );
}
