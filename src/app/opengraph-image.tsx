import { OG_SIZE, socialCard } from "@/lib/og/card";
import { CallPicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: Turn Booked Calls Into Signed Clients. The live co-pilot suggests the next question during a call.";

export default async function Image() {
  return socialCard({
    headline: ["Turn Booked", "Calls Into", "*Signed* Clients."],
    note: "Pre-call reports and a live co-pilot for automation and AI agencies.",
    picture: <CallPicture />,
  });
}
