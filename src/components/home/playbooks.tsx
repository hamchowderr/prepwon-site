"use client";

import Link from "next/link";
import { useState } from "react";
import { FIXES, INDUSTRY_PLAYBOOKS } from "@/lib/library";
import { cn } from "@/lib/utils";
import { filterPlaybooks, type Industry, type Lever } from "./industries";
import { IndustryPicker, PerIndustry } from "./picker";

const FILTERS: { label: string; lever?: Lever }[] = [
  { label: "All" },
  { label: "Leads", lever: "leads" },
  { label: "Conversion", lever: "conversion" },
  { label: "Transactions", lever: "transactions" },
  { label: "Average Sale", lever: "average sale" },
  { label: "Margin", lever: "margin" },
];

/**
 * One playbook row: an open row with a thin rule, no box, so a filter that leaves one or two
 * playbooks never stretches a card. Every row types its sample price in, holds it and clears
 * it on a loop (`.typ`, off when reduced motion is asked for). Rows start at different times
 * so they don't type in step.
 */
function PlaybookRow({ playbook, index }: { playbook: Industry["playbooks"][number]; index: number }) {
  return (
    <li
      data-testid="playbook-card"
      className="grid grid-cols-[1fr_150px_auto] items-center gap-[28px] [border-top:1px_solid_rgba(241,236,246,.10)] py-[20px] max-[760px]:grid-cols-[1fr_auto] max-[760px]:gap-x-[16px] max-[760px]:gap-y-[14px]"
    >
      <div className="flex min-w-0 flex-col gap-[4px] max-[760px]:col-span-2">
        <span className="ml text-[10.5px]">
          <span className="text-[#f2b89a]">Fixes {playbook.lever}</span> · {playbook.questions} questions
        </span>
        <h3 className="m-0 font-serif text-[26px] leading-[1.1] font-normal tracking-[-0.03em]">{playbook.name}</h3>
        <span className="text-[15px] text-[#9a96aa]">{playbook.audience}</span>
      </div>
      <div className="flex flex-col gap-[2px]">
        <span className="ml text-[10px]">Your Price</span>
        <div
          className="typ overflow-hidden font-mono text-[16px] whitespace-nowrap text-[#f3efe7] [border-right:2px_solid_#f2b89a]"
          style={{
            width: `${playbook.price.length}ch`,
            animationDelay: `${index * -0.8}s`,
            ["--w" as string]: `${playbook.price.length}ch`,
          }}
        >
          {playbook.price}
        </div>
      </div>
      <span className="b bp min-h-[38px] p-[0_14px] text-[13px] text-[#1e2033]">Added ✓</span>
    </li>
  );
}

/** "Start from a playbook": sample playbooks per industry, filterable by the number each one fixes. */
export function Playbooks() {
  const [lever, setLever] = useState<Lever | undefined>(undefined);
  return (
    <section id="playbooks" className="scroll-mt-[90px] p-[0_0_130px]">
      <div className="w flex flex-col gap-[44px]">
        <div className="flex flex-wrap items-end justify-between gap-[32px]">
          <h2 className="h2">
            Start From a Playbook.
            <br />
            <span>Set Your Own Price.</span>
          </h2>
          <p className="m-0 max-w-[380px] text-[16px] leading-[1.6] text-[#9a96aa]">
            Each playbook holds the offer, the leak it fixes and the questions to ask. Add the ones you sell,
            put in your price, and prepwon starts suggesting them on calls.
          </p>
        </div>
        <IndustryPicker label="Playbooks for:" />
        <div role="group" aria-label="Filter playbooks" className="grid grid-cols-3 gap-[8px] sm:flex sm:flex-wrap">
          {FILTERS.map((f) => {
            const on = f.lever === lever;
            return (
              <button
                key={f.label}
                type="button"
                aria-pressed={on}
                onClick={() => setLever(f.lever)}
                className={cn(
                  "b min-h-[40px] cursor-pointer p-[0_16px] [font:inherit] text-[14px]",
                  on ? "bp [border-width:0] text-[#1e2033]" : "bg [border-width:1px]",
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <PerIndustry>
          {(ind) => {
            const shown = filterPlaybooks(ind.playbooks, lever);
            return shown.length > 0 ? (
              <ul className="m-0 flex list-none flex-col p-0 [border-bottom:1px_solid_rgba(241,236,246,.10)]">
                {shown.map((p, i) => (
                  <PlaybookRow key={p.name} playbook={p} index={i} />
                ))}
              </ul>
            ) : (
              <p className="m-0 text-[15px] text-[#9a96aa]">
                No sample {ind.label.toLowerCase()} playbook fixes {lever} yet. You can write your own.
              </p>
            );
          }}
        </PerIndustry>
        <Link href="/playbooks" className="b bg self-start">
          See All {FIXES.length} Services and {INDUSTRY_PLAYBOOKS.length} Industries <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
