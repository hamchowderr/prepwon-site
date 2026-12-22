import type { Metadata } from "next";
import { BriefSheet } from "@/components/home/brief";
import { INDUSTRIES } from "@/components/home/industries";
import { CircleCheck } from "@/components/site/check";
import { Faq, type Question } from "@/components/site/faq";
import { SiteShell } from "@/components/site/shell";
import { StartForm } from "@/components/site/start-form";
import { TOOLS } from "@/lib/integrations";
import { PRIVACY_HREF, SIGN_IN_HREF, TERMS_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Join the Beta",
  description: "prepwon is in a closed beta. Join the waitlist with your company website and work email.",
};

/** Places each friend who joins with your link moves you up; the app uses the same number. */
const SPOTS_PER_FRIEND = 5;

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

const NEXT_STEPS = [
  {
    title: "We Open Your Spot",
    body: `We let people in by place in line and email you when it's your turn. Each friend who joins with your link moves you up ${SPOTS_PER_FRIEND} spots.`,
  },
  { title: "Connect Your Calendar", body: "Google or Outlook. prepwon watches for booked calls with a meeting link." },
  { title: "Add Your Services", body: "Start from an industry playbook or type your own services and prices." },
  { title: "Connect Your CRM", body: "Optional. GoHighLevel, HubSpot, Salesforce or FluentCRM." },
  { title: "Your Next Booked Call Gets a Pre-Call Report", body: "You get a message when it is ready." },
];

const CONNECT_LOGOS = [
  TOOLS.googleCalendar,
  TOOLS.outlookCalendar,
  TOOLS.gohighlevel,
  TOOLS.hubspot,
  TOOLS.salesforce,
  TOOLS.fluentcrm,
];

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
    a: "Google and Outlook calendars; Zoom, Google Meet and Microsoft Teams calls; and GoHighLevel, HubSpot, Salesforce or FluentCRM if you use a CRM.",
  },
  {
    q: "I Already Have Access. How Do I Sign In?",
    a: (
      <>
        Go to <a href={SIGN_IN_HREF}>Sign in</a> and use the email you joined with. We send you a code; there's no password.
      </>
    ),
  },
];

const SAMPLE = INDUSTRIES[0]!;

export default function StartPage() {
  return (
    <SiteShell tone="night" current="/start" className="[&_main]:p-[64px_0_0]">
      <div className="w grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] items-start gap-[56px]">
        <div className="pn flex max-w-[480px] flex-col gap-[18px] p-[36px] max-[760px]:p-[24px]">
          <h1 className="m-0 font-serif text-[40px] leading-[1.1] font-normal">Join the Beta</h1>
          <p className="m-0 text-[16px] text-[#9a96aa]">
            prepwon is in a closed beta. Join the waitlist and we&apos;ll email you when your spot opens. Free during the beta.
          </p>
          <StartForm tone="night" />
          <p className="m-0 text-[14px] text-[#c9c5d6]">
            After you join, share your link: each friend who joins moves you up {SPOTS_PER_FRIEND} spots.
          </p>
          <p className="m-0 text-[13px] text-[#9a96aa]">
            Already in? <a href={SIGN_IN_HREF}>Sign in</a>. By continuing you agree to the{" "}
            <a href={TERMS_HREF}>Terms</a> and <a href={PRIVACY_HREF}>Privacy policy</a>.
          </p>
        </div>
        <div className="flex min-w-0 flex-col gap-[20px]">
          <h2 className="m-0 font-serif text-[32px] font-normal">What You Get Before Every Call</h2>
          <p className="m-0 text-[16px] text-[#9a96aa]">
            A sample report for {SAMPLE.company}, a {SAMPLE.label.toLowerCase()}. Yours is built from your
            prospect&apos;s website, reviews and listings.
          </p>
          <BriefSheet ind={SAMPLE} />
        </div>
      </div>

      <section aria-labelledby="deal-title" className="p-[110px_0_0]">
        <div className="w flex flex-col gap-[40px]">
          <h2 id="deal-title" className="h2 text-[52px] max-[760px]:text-[42px]">
            The Beta Deal.
            <br />
            <span>Free, in Return for Honest Feedback.</span>
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-[48px]">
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
          </div>
        </div>
      </section>

      <section aria-labelledby="next-title" className="p-[110px_0_0]">
        <div className="w grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-[48px]">
          <h2 id="next-title" className="h2 text-[52px] max-[760px]:text-[42px]">
            What Happens
            <br />
            <span>After You Join.</span>
          </h2>
          <div className="flex flex-col gap-[24px]">
            <ol className="m-0 flex list-none flex-col p-0">
              {NEXT_STEPS.map((step, i) => {
                const last = i === NEXT_STEPS.length - 1;
                return (
                  <li
                    key={step.title}
                    className="grid grid-cols-[40px_1fr] gap-[14px] [border-top:1px_solid_rgba(241,236,246,.10)] p-[18px_0]"
                  >
                    <span
                      className={
                        last
                          ? "inline-flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#f2b89a] text-[14px] font-semibold text-[#1e2033]"
                          : "inline-flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#3b426d] text-[14px] font-semibold text-[#fff]"
                      }
                    >
                      {i + 1}
                    </span>
                    <div>
                      <p className="m-0 text-[17px] font-semibold">{step.title}</p>
                      <p className="m-[4px_0_0] text-[15px] text-[#9a96aa]">{step.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="flex flex-wrap items-center gap-[14px] text-[14px] text-[#9a96aa]">
              {CONNECT_LOGOS.map((t) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={t.name} src={t.logo} alt={t.name} width={22} height={22} className="h-[22px] w-[22px] flex-none object-contain" />
              ))}
              <span>Works with your calendar and CRM.</span>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="p-[110px_0]">
        <div className="w grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-[48px]">
          <h2 id="faq-title" className="h2 text-[52px] max-[760px]:text-[42px]">
            Beta Questions.
            <br />
            <span>Plain Answers.</span>
          </h2>
          <Faq tone="night" questions={QUESTIONS} />
        </div>
      </section>
    </SiteShell>
  );
}
