import { OG_SIZE, socialCard } from "@/lib/og/card";
import { QuestionsPicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: Terms of Service. A sample pre-call report with questions to ask.";

export default async function Image() {
  return socialCard({
    headline: ["Terms of", "*Service.*"],
    note: "The rules for using prepwon.",
    picture: <QuestionsPicture />,
  });
}
