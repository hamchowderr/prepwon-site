import type { Metadata } from "next";
import { Brief } from "@/components/home/brief";
import { Closing } from "@/components/home/closing";
import { HomeFaq } from "@/components/home/faq";
import { Formula } from "@/components/home/formula";
import { Hero, HeroBackdrop } from "@/components/home/hero";
import { IndustryRadios } from "@/components/home/picker";
import { Playbooks } from "@/components/home/playbooks";
import { Screens } from "@/components/home/screens";
import { Story } from "@/components/home/story";
import { Tools } from "@/components/home/tools";
import { DesktopApp } from "@/components/site/desktop-app";
import { SiteShell } from "@/components/site/shell";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Tells Google to show the site as "prepwon", not its address. */
const SITE_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "prepwon", url: `${SITE_URL}/` },
    { "@type": "Organization", name: "prepwon", url: `${SITE_URL}/`, logo: `${SITE_URL}/icon.svg` },
  ],
};

export default function HomePage() {
  return (
    <SiteShell
      tone="night"
      current="/"
      before={
        <>
          <IndustryRadios />
          <HeroBackdrop />
        </>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_DATA) }} />
      <Hero />
      <Story />
      <Brief />
      <Formula />
      <Screens />
      <DesktopApp />
      <Playbooks />
      <Tools />
      <HomeFaq />
      <Closing />
    </SiteShell>
  );
}
