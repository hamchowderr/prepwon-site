import type { Metadata } from "next";
import { CreditCard, Globe, MailCheck } from "lucide-react";
import { SiteShell } from "@/components/site/shell";
import { StartForm } from "@/components/site/start-form";
import { WORKS_WITH } from "@/lib/integrations";
import { PRIVACY_HREF, SIGN_IN_HREF, TERMS_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request Beta Access",
  description: "prepwon is in private beta. Request access with your company website and work email.",
};

const CHECKS = [
  [CreditCard, "No Credit Card"],
  [MailCheck, "No Password"],
  [Globe, "Built From Your Site"],
] as const;

export default function StartPage() {
  return (
    <SiteShell tone="night" current="/start" className="[&_main]:p-[64px_0_96px] max-[760px]:[&_main]:p-[32px_0_64px]">
      <div className="w flex flex-col items-center gap-[28px]">
        <div className="pn flex w-full max-w-[520px] flex-col gap-[18px] p-[36px] max-[760px]:p-[24px]">
          <div className="flex flex-wrap items-center gap-[12px]">
            <h1 className="m-0 font-serif text-[40px] leading-[1.1] font-normal">Request Access</h1>
            <span
              data-testid="beta-badge"
              className="rounded-full border border-[#f2b89a]/50 bg-[#f2b89a]/10 px-[10px] py-[3px] text-[12px] font-semibold tracking-[.04em] text-[#f2b89a] uppercase"
            >
              Beta
            </span>
          </div>
          <p className="m-0 text-[16px] text-[#9a96aa]">
            prepwon is in private beta and free while it is. Tell us your website and work email. We&apos;ll email
            you once your access is approved.
          </p>
          <StartForm tone="night" framed={false} />
          <p className="m-0 text-[13px] text-[#9a96aa]">
            Already have access? <a href={SIGN_IN_HREF}>Sign In</a>. By continuing you agree to the{" "}
            <a href={TERMS_HREF}>Terms</a> and <a href={PRIVACY_HREF}>Privacy Policy</a>.
          </p>
        </div>
        <ul
          aria-label="Free to start"
          className="m-0 flex list-none justify-center gap-x-[12px] p-0 text-[12.5px] whitespace-nowrap text-[#9a96aa] max-[379px]:gap-x-[8px] max-[379px]:text-[11.5px] sm:gap-x-[18px] sm:text-[13px]"
        >
          {CHECKS.map(([Icon, item]) => (
            <li key={item} className="flex items-center gap-[6px]">
              <Icon aria-hidden="true" className="size-[15px] flex-none text-[#f2b89a]" strokeWidth={1.75} />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-[20px] flex flex-col items-center gap-[14px]" aria-label="Works With">
          <p className="m-0 text-[12px] font-semibold tracking-[.08em] text-[#9a96aa] uppercase">Works With</p>
          <ul className="m-0 grid list-none grid-cols-2 gap-x-[28px] gap-y-[12px] p-0 text-[14px] text-[#f3efe7] sm:flex sm:gap-x-[32px]">
            {WORKS_WITH.map((t) => (
              <li key={t.name} className="flex items-center gap-[8px] whitespace-nowrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.logo} alt="" width={20} height={20} className="h-[20px] w-[20px] flex-none object-contain" />
                {t.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SiteShell>
  );
}
