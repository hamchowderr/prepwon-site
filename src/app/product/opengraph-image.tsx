import { OG_SIZE, socialCard } from "@/lib/og/card";
import { QuestionsPicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: From a Booking to a Better Sales Call. A pre-call report with a likely problem and questions to ask.";

export default async function Image() {
  return socialCard({
    headline: ["From a Booking", "to a *Better*", "Sales Call."],
    headlineSize: 78,
    note: "Every booked call gets a pre-call report with the questions worth asking.",
    picture: <QuestionsPicture />,
  });
}
