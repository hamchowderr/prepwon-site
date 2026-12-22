import { HVAC_GUIDE } from "@/lib/guides";
import { OG_SIZE, socialCard } from "@/lib/og/card";
import { GuidePicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: Know What to Ask First. The five questions in the HVAC guide.";

export default async function Image() {
  return socialCard({
    headline: ["Know What", "to Ask", "*First.*"],
    note: "Discovery call guides for automation and AI agencies, one industry at a time.",
    picture: <GuidePicture guide={HVAC_GUIDE} />,
  });
}
