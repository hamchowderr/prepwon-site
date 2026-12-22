import { HVAC_GUIDE } from "@/lib/guides";
import { OG_SIZE, socialCard } from "@/lib/og/card";
import { GuidePicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: Five Questions to Ask an HVAC Owner, listed by topic.";

export default async function Image() {
  return socialCard({
    headline: ["Five Questions", "to Ask an", "HVAC *Owner.*"],
    headlineSize: 74,
    note: "Before you suggest anything. With the answers to listen for.",
    picture: <GuidePicture guide={HVAC_GUIDE} />,
  });
}
