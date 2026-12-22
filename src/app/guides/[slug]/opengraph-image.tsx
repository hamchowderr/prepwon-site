import { GUIDES } from "@/lib/guides";
import { OG_SIZE, socialCard } from "@/lib/og/card";
import { GuidePicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: Five questions to ask the owner before you suggest anything, listed by topic.";

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug)!;
  return socialCard({
    headline: ["Five Questions", `to Ask ${/ an /.test(guide.title) ? "an" : "a"}`, guide.card],
    headlineSize: 74,
    note: "Before you suggest anything. With the answers to listen for.",
    picture: <GuidePicture guide={guide} />,
  });
}
