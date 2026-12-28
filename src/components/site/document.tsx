import type { ReactNode } from "react";
import { HeroBackdrop } from "@/components/home/hero";
import { SiteShell } from "@/components/site/shell";

export type DocumentSection = { id: string; title: string; body: ReactNode };

/** A page that is read top to bottom: a title, its sections, and a list of them that stays beside the text. */
export function DocumentPage({
  current,
  title,
  note,
  intro,
  sections,
}: {
  current: string;
  title: string;
  note?: string;
  intro: ReactNode;
  sections: DocumentSection[];
}) {
  return (
    <SiteShell tone="night" current={current} before={<HeroBackdrop />}>
      <article className="w p-[76px_40px_110px]! max-[760px]:p-[48px_20px_72px]!">
        <header className="flex max-w-[760px] flex-col gap-[18px]">
          <h1 className="h1 m-0 font-serif text-[68px] leading-[1] font-normal tracking-[-0.05em] max-[760px]:text-[44px]!">{title}</h1>
          {note && <p className="m-0 text-[14.5px] text-[#9a96aa]">{note}</p>}
          <p className="m-0 text-[18px] leading-[1.6] text-[#c9c5d4]">{intro}</p>
        </header>
        <div className="mt-[56px] grid gap-[40px] min-[960px]:grid-cols-[240px_minmax(0,1fr)] min-[960px]:gap-[72px]">
          <nav aria-label="On This Page" className="self-start min-[960px]:sticky min-[960px]:top-[32px]">
            <h2 className="m-[0_0_12px] text-[14px] font-semibold text-[#f2b89a]">On This Page</h2>
            <ul className="m-0 flex list-none flex-col gap-[2px] p-0">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block py-[6px] text-[14.5px] leading-[1.4] text-[#c9c5d4] no-underline hover:text-[#f3efe7]">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex min-w-0 flex-col gap-[48px]">
            {sections.map((s) => (
              <section
                key={s.id}
                id={s.id}
                className="flex max-w-[760px] scroll-mt-[32px] flex-col gap-[14px] text-[16.5px] leading-[1.65] text-[#c9c5d4] [&_a]:text-[#f2b89a] [&_a]:underline [&_a]:underline-offset-[4px] [&_li]:pl-[4px] [&_ol]:m-0 [&_ol]:flex [&_ol]:list-decimal [&_ol]:flex-col [&_ol]:gap-[8px] [&_ol]:pl-[22px] [&_p]:m-0 [&_strong]:font-semibold [&_strong]:text-[#f3efe7] [&_ul]:m-0 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-[8px] [&_ul]:pl-[22px]"
              >
                <h2 className="m-0 font-serif text-[32px] leading-[1.15] font-normal tracking-[-0.03em] text-[#f3efe7] max-[760px]:text-[28px]">{s.title}</h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
