import type { Metadata } from "next";
import { CreditCard, Globe, MailCheck } from "lucide-react";
import { BriefSheet } from "@/components/home/brief";
import { HeroBackdrop } from "@/components/home/hero";
import { IndustryPicker, IndustryRadios, PerIndustry } from "@/components/home/picker";
import { Booking, BriefReady, CrmNote, ScrollStory, type StoryStep } from "@/components/home/story";
import { CircleCheck } from "@/components/site/check";
import { Faq, type Question } from "@/components/site/faq";
import { SiteShell } from "@/components/site/shell";
import { StartForm } from "@/components/site/start-form";
import { PlaceInLine, Services, SPOTS_PER_FRIEND } from "@/components/start/visuals";
import { WORKS_WITH } from "@/lib/integrations";
import { PRIVACY_HREF, SIGN_IN_HREF, TERMS_HREF } from "@/lib/site";
import { Reveal } from "@/components/site/motion";

// No canonical address: Facebook would treat it as the link's own and drop a shared link's ?ref= code.
export const metadata: Metadata = {
  title: "Join the Beta",
  description: "prepwon is in a closed beta. Join the waitlist with your company website and work email.",
};

const GET = [
  "The full app while it's free: pre-call reports, the live co-pilot and follow-ups.",
  "A pre-call report for every booked call with a meeting link.",
  "A direct line to the people building it.",
];

const ASK = [
  "Use it on your real booked calls.",
  "Tell us what breaks, and what's missing.",
  "Share your link with people who sell on calls.",
];

const NEXT_STEPS: StoryStep[] = [
  {
    Visual: () => <PlaceInLine />,
    text: () => ({
      time: "Today",
      title: "We Open Your Spot",
      body: `We let people in by place in line and email you when it's your turn. Each friend who joins with your link moves you up ${SPOTS_PER_FRIEND} spots.`,
    }),
  },
  {
    Visual: Booking,
    text: () => ({
      time: "Your Turn",
      title: "Connect Your Calendar",
      body: "Google or Outlook. prepwon watches for booked calls with a meeting link.",
    }),
  },
  {
    Visual: Services,
    text: () => ({
      time: "Setup",
      title: "Add Your Services",
      body: "Start from an industry playbook or type your own services and prices.",
    }),
  },
  {
    Visual: CrmNote,
    text: () => ({
      time: "Optional",
      title: "Connect Your CRM",
      body: "GoHighLevel or HubSpot. Notes from each call go to the contact.",
    }),
  },
  {
    Visual: BriefReady,
    text: () => ({
      time: "Every Booked Call",
      title: "Your Next Booked Call Gets a Pre-Call Report",
      body: "You get a message when it is ready.",
    }),
  },
];

const CHECKS = [
  [CreditCard, "No Credit Card"],
  [MailCheck, "No Password"],
  [Globe, "Built From Your Site"],
] as const;

const QUESTIONS: Question[] = [
  { q: "What Does the Beta Cost?", a: "Nothing. prepwon is free during the beta, and you don't need a credit card." },
  {
    q: "When Do I Get In?",
    a: "We let people in by place in line, a few at a time, and email you when your spot opens. Then you sign in with the same email.",
  },
  {
    q: "How Do I Move Up the Line?",
    a: `After you join you get your own link. Each friend who joins with it moves you up ${SPOTS_PER_FRIEND} spots.`,
  },
  {
    q: "What Does It Work With?",
    a: "Google and Outlook calendars; Zoom, Google Meet and Microsoft Teams calls; and GoHighLevel or HubSpot if you use a CRM.",
  },
  {
    q: "I Already Have Access. How Do I Sign In?",
    a: (
      <>
        Go to <a href={SIGN_IN_HREF}>Sign In</a> and use the email you joined with. We send you a code; there's no password.
      </>
    ),
  },
];

export default function StartPage() {
  return (
    <SiteShell
      tone="night"
      current="/start"
      className="[&_main]:p-[64px_0_0] max-[760px]:[&_main]:p-[32px_0_0]"
      before={
        <>
          <IndustryRadios />
          <HeroBackdrop />
        </>
      }
    >
      <div className="w relative grid items-stretch gap-[48px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="pn up flex min-w-0 flex-col gap-[18px] p-[36px] max-[760px]:p-[24px]">
          <div className="flex flex-wrap items-center gap-x-[14px] gap-y-[8px]">
            <h1 className="m-0 font-serif text-[44px] leading-[1.05] font-normal tracking-[-0.03em] max-[760px]:text-[38px]">
              Join the Beta
            </h1>
            <span
              data-testid="beta-badge"
              className="rounded-full [border:1px_solid_rgba(242,184,154,.45)] bg-[rgba(242,184,154,.10)] p-[3px_10px] text-[12px] font-semibold tracking-[.08em] text-[#f2b89a] uppercase"
            >
              Beta
            </span>
          </div>
          <p className="m-0 text-[16px] leading-[1.6] text-[#9a96aa]">
            prepwon is in a closed beta. Join the waitlist and we&apos;ll email you when your spot opens. Free during the
            beta.
          </p>
          <StartForm tone="night" framed={false} askQuestions />
          <p className="m-0 text-[14px] leading-[1.55] text-[#c9c5d6]">
            After you join, share your link: each friend who joins moves you up {SPOTS_PER_FRIEND} spots.
          </p>
          <div className="mt-auto flex flex-col gap-[16px] [border-top:1px_solid_rgba(241,236,246,.10)] pt-[18px]">
            <ul
              aria-label="Free to start"
              className="m-0 grid list-none grid-cols-3 gap-x-[10px] p-0 text-center text-[12.5px] leading-[1.3] text-[#c9c5d6] sm:flex sm:gap-x-[18px] sm:text-left sm:text-[13px] sm:whitespace-nowrap"
            >
              {/* Phones stack each icon over its words, three even columns; wider screens keep one line. */}
              {CHECKS.map(([Icon, label]) => (
                <li key={label} className="flex flex-col items-center gap-[6px] sm:flex-row">
                  <Icon aria-hidden="true" className="size-[14px] flex-none text-[#f2b89a]" strokeWidth={1.75} />
                  {label}
                </li>
              ))}
            </ul>
            <p className="m-0 text-[13px] leading-[1.55] text-[#9a96aa]">
              Already in? <a href={SIGN_IN_HREF}>Sign In</a>. By continuing you agree to the{" "}
              <a href={TERMS_HREF}>Terms</a> and <a href={PRIVACY_HREF}>Privacy Policy</a>.
            </p>
          </div>
        </div>
        <div className="up d2 flex min-w-0 flex-col gap-[18px]">
          <h2 className="m-0 font-serif text-[30px] leading-[1.1] font-normal tracking-[-0.02em] max-[760px]:text-[26px]">
            Your Report Before Every Call
          </h2>
          <IndustryPicker label="See a report for:" />
          <div
            data-testid="report-frame"
            className="relative min-h-[380px] flex-1 overflow-hidden rounded-[14px] [container-type:size] motion-reduce:overflow-y-auto max-lg:h-[480px] max-lg:flex-none"
          >
            <PerIndustry>
              {(ind) => (
                <div className="rs">
                  <BriefSheet ind={ind} />
                </div>
              )}
            </PerIndustry>
            {/* As tall as the report's bottom padding, so it never covers text once the report rests at its end. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[34px] rounded-b-[14px] max-[760px]:h-[24px] bg-[linear-gradient(rgba(251,246,238,0),#fbf6ee_75%)]"
            />
          </div>
        </div>
      </div>

      <section aria-labelledby="deal-title" className="p-[110px_0_110px]">
        <div className="w flex flex-col gap-[40px]">
          <Reveal>
            <h2 id="deal-title" className="h2 text-[52px] max-[760px]:text-[42px]">
              The Beta Deal.
              <br />
              <span>Free, in Return for Honest Feedback.</span>
            </h2>
          </Reveal>
          <Reveal stagger={0.12} className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-[48px]">
            {[
              { title: "What You Get", items: GET },
              { title: "What We Ask", items: ASK },
            ].map((col) => (
              <div key={col.title} className="flex flex-col gap-[14px] [border-top:1px_solid_rgba(241,236,246,.10)] pt-[20px]">
                <h3 className="m-0 text-[19px] font-semibold">{col.title}</h3>
                <ul className="m-0 flex list-none flex-col gap-[12px] p-0">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-[10px] text-[16px] text-[#c9c5d6]">
                      <span className="mt-[5px]">
                        <CircleCheck />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
          <div className="flex flex-col items-center gap-[14px]">
            <span className="ml text-[11px]">Works With</span>
            <ul
              aria-label="Works With"
              className="m-0 flex max-w-[440px] list-none flex-wrap justify-center gap-x-[14px] gap-y-[14px] p-0 text-[13px] text-[#c9c5d6] sm:gap-x-[32px] sm:text-[14px] lg:max-w-none"
            >
              {WORKS_WITH.map((t) => (
                <li key={t.name} className="flex items-center gap-[7px] whitespace-nowrap sm:gap-[10px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.logo} alt="" width={20} height={20} className="h-[20px] w-[20px] flex-none object-contain" />
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ScrollStory
        id="after-you-join"
        heading="What Happens"
        sub="After You Join."
        pickerLabel="See it for:"
        steps={NEXT_STEPS}
      />

      <section aria-labelledby="faq-title" className="p-[40px_0_110px]">
        <div className="w grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-[48px]">
          <Reveal>
            <h2 id="faq-title" className="h2 text-[52px] max-[760px]:text-[42px]">
              Beta Questions.
              <br />
              <span>Plain Answers.</span>
            </h2>
          </Reveal>
          <Faq tone="night" questions={QUESTIONS} />
        </div>
      </section>
    </SiteShell>
  );
}
