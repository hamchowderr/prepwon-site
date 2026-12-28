import { ALL_GUIDES } from "@/lib/guides";
import { OG_SIZE, socialCard } from "@/lib/og/card";
import { GuidePicture } from "@/lib/og/pictures";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "prepwon: The five parts of this guide, listed by topic.";

export function generateStaticParams() {
  return ALL_GUIDES.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = ALL_GUIDES.find((g) => g.slug === slug)!;
  const starter = "topics" in guide;
  return socialCard({
    headline: starter ? guide.card : ["Five Questions", `to Ask ${/ an /.test(guide.title) ? "an" : "a"}`, guide.card],
    headlineSize: 74,
    note: starter ? "Five steps for builders with no clients yet." : "Before you suggest anything. With the answers to listen for.",
    picture: <GuidePicture guide={guide} />,
  });
}
