import { OG_SIZE, socialCard } from "@/lib/og/card";
import { KnownPicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: Privacy Policy. A sample pre-call report.";

export default async function Image() {
  return socialCard({
    headline: ["Privacy", "*Policy.*"],
    note: "What prepwon collects, and how to have it deleted.",
    picture: <KnownPicture />,
  });
}
