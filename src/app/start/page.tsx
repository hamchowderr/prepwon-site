import type { Metadata } from "next";
import { SiteShell } from "@/components/site/shell";
import { StartForm } from "@/components/site/start-form";
import { TOOLS } from "@/lib/integrations";
import { PRIVACY_HREF, SIGN_IN_HREF, TERMS_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Join the Beta",
  description: "prepwon is in a closed beta. Join the waitlist with your company website and work email.",
};

const NEXT_STEPS = [
  {
    title: "We Open Your Spot",
    body: "prepwon is in a closed beta. We let people in a few at a time and email you when it is your turn.",
  },
  {
    title: "Connect Your Calendar",
    body: "Google or Outlook. prepwon watches for booked calls with a meeting link.",
  },
  {
    title: "Add Your Services",
    body: "Start from an industry playbook or type your own services and prices.",
  },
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

export default function StartPage() {
  return (
    <SiteShell tone="night" current="/start" className="[&_main]:p-[64px_0_96px]">
      <div className="w grid grid-cols-[repeat(auto-fit,minmax(min(360px,100%),1fr))] items-start gap-[56px]">
        <div className="pn flex max-w-[480px] flex-col gap-[18px] p-[36px] max-[760px]:p-[24px]">
          <h1 className="m-0 font-serif text-[40px] leading-[1.1] font-normal">Join the Beta</h1>
          <p className="m-0 text-[16px] text-[#9a96aa]">
            prepwon is in a closed beta. Join the waitlist and we&apos;ll email you when your spot opens. Free during the beta.
          </p>
          <StartForm tone="night" />
          <p className="m-0 text-[13px] text-[#9a96aa]">
            Already in? <a href={SIGN_IN_HREF}>Sign in</a>. By continuing you agree to the{" "}
            <a href={TERMS_HREF}>Terms</a> and <a href={PRIVACY_HREF}>Privacy policy</a>.
          </p>
        </div>
        <div className="flex flex-col gap-[24px] pt-[12px]">
          <h2 className="m-0 font-serif text-[32px] font-normal">What Happens Next</h2>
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
              <img
                key={t.name}
                src={t.logo}
                alt={t.name}
                width={22}
                height={22}
                className="h-[22px] w-[22px] flex-none object-contain"
              />
            ))}
            <span>Works with your calendar and CRM.</span>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
