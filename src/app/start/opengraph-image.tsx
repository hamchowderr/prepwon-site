import { OG_SIZE, socialCard } from "@/lib/og/card";
import { KnownPicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: Join the Beta. A pre-call report showing what is known about a business before the call.";

export default async function Image() {
  return socialCard({
    headline: ["Join the", "*Beta.*"],
    headlineSize: 124,
    note: "Get a pre-call report for every booked call. Free during the beta.",
    picture: <KnownPicture />,
  });
}
