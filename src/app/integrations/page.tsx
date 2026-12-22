import type { Metadata } from "next";
import { Closing } from "@/components/home/closing";
import { HeroBackdrop } from "@/components/home/hero";
import { IndustryRadios } from "@/components/home/picker";
import { AllTools, IntegrationsHero, IntegrationsStory } from "@/components/integrations/integrations";
import { SiteShell } from "@/components/site/shell";

export const metadata: Metadata = {
  title: "Calendar, Meeting and CRM Integrations",
  alternates: { canonical: "/integrations" },
  description: "Connect Google Calendar, Outlook, Zoom, Google Meet, Microsoft Teams, HubSpot, GoHighLevel, Salesforce and Slack to prepwon.",
};

export default function IntegrationsPage() {
  return (
    <SiteShell
      tone="night"
      current="/integrations"
      before={
        <>
          <IndustryRadios />
          <HeroBackdrop />
        </>
      }
    >
      <IntegrationsHero />
      <IntegrationsStory />
      <AllTools />
      <Closing secondary={{ href: "/product", label: "See How It Works" }} />
    </SiteShell>
  );
}
