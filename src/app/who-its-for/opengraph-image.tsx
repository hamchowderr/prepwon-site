import { OG_SIZE, socialCard } from "@/lib/og/card";
import { GapsPicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: Made for the People Who Build. Usual gaps in an industry, each with the kind of fix it needs.";

export default async function Image() {
  return socialCard({
    headline: ["Made for the", "People Who", "*Build.*"],
    note: "For automation and AI agencies. Find the gap first, then pick the fix.",
    picture: <GapsPicture />,
  });
}
