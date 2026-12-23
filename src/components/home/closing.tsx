import Link from "next/link";
import { DawnLight, Reveal, StarLink } from "@/components/site/motion";

/** Closing call to action; `secondary` is the second button (defaults to How It Works). */
export function Closing({
  secondary = { href: "/product", label: "See How It Works" },
}: {
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(50%_70%_at_50%_100%,rgba(242,184,154,.22),transparent_70%)] p-[150px_0_120px]">
      <DawnLight />
      <div className="w relative flex flex-col items-center gap-[28px] text-center">
        <Reveal>
          <h2 className="h2 text-[84px] tracking-[-0.055em] max-[760px]:text-[48px]">
            Your Next Client Is
            <br />
            <span className="italic">Already on Your Calendar.</span>
          </h2>
        </Reveal>
        <div className="flex flex-wrap justify-center gap-[12px]">
          <StarLink href="/start">
            Join the Beta <span aria-hidden="true">→</span>
          </StarLink>
          <Link href={secondary.href} className="b bg">
            {secondary.label}
          </Link>
        </div>
        <p className="ml m-0 text-[11px] text-[#f1ecf6]">No Credit Card · No Password</p>
      </div>
    </section>
  );
}
