import { OG_SIZE, socialCard } from "@/lib/og/card";
import { LogosPicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: Works With the Tools You Already Use. Logos of the calendars, meeting apps, CRMs and chat apps it connects to.";

export default async function Image() {
  return socialCard({
    headline: ["Works With", "the Tools You", "*Already* Use."],
    note: "Your calendar, meeting apps, CRM and team chat.",
    picture: await LogosPicture(),
  });
}
