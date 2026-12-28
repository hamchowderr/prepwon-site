import { OG_SIZE, socialCard } from "@/lib/og/card";
import { LogosPicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: HubSpot Setup Guide. Logos of the tools prepwon connects to.";

export default async function Image() {
  return socialCard({
    headline: ["HubSpot", "*Setup* Guide."],
    note: "Reports and call notes on the matching contact.",
    picture: await LogosPicture(),
  });
}
