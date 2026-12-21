import type { Metadata } from "next";
import { Closing } from "@/components/home/closing";
import { HeroBackdrop } from "@/components/home/hero";
import { IndustryRadios } from "@/components/home/picker";
import { IndustryList, LibraryHero, ServiceList } from "@/components/playbooks/library";
import { SiteShell } from "@/components/site/shell";

export const metadata: Metadata = {
  title: "Playbooks",
  description: "Every service and industry playbook a new prepwon account starts with. You set every price.",
};

export default function PlaybooksPage() {
  return (
    <SiteShell
      tone="night"
      current="/playbooks"
      before={
        <>
          <IndustryRadios />
          <HeroBackdrop />
        </>
      }
    >
      <LibraryHero />
      <ServiceList />
      <IndustryList />
      <Closing secondary={{ href: "/product", label: "See How It Works" }} />
    </SiteShell>
  );
}
