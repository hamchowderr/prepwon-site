"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { filterPlaybooks, type Industry, type Lever } from "./industries";
import { IndustryPicker, PerIndustry } from "./picker";
import { GlowCard, Reveal } from "@/components/site/motion";

const FILTERS: { label: string; lever?: Lever }[] = [
  { label: "All" },
  { label: "Leads", lever: "leads" },
  { label: "Conversion", lever: "conversion" },
  { label: "Transactions", lever: "transactions" },
  { label: "Average Sale", lever: "average sale" },
  { label: "Margin", lever: "margin" },
];

/**
 * One playbook card. Every card types its sample price in, holds it and clears it on a loop
 * (`.typ`, off when reduced motion is asked for). Cards start at different times so they
 * don't type in step.
 */
function PlaybookCard({ playbook, index }: { playbook: Industry["playbooks"][number]; index: number }) {
  return (
    <li data-testid="playbook-card">
      <Reveal className="h-full" delay={(index % 3) * 0.08}>
        <GlowCard
          className="flex h-full flex-col gap-[12px] [border-color:rgba(242,184,154,.45)]"
          padding="20px"
          radius={16}
          shadow="0 30px 80px -40px rgba(242,184,154,.45)"
        >
          <div className="flex items-center justify-between gap-[10px]">
            <span className="ml text-[10.5px] text-[#f2b89a]">Fixes {playbook.lever}</span>
            <span className="font-mono text-[11px] text-[#9a96aa]">{playbook.questions} questions</span>
          </div>
          <h3 className="m-0 font-serif text-[26px] leading-[1.1] font-normal tracking-[-0.03em]">
            {playbook.name}
          </h3>
          <span className="text-[14px] text-[#9a96aa]">{playbook.audience}</span>
          <div className="mt-auto flex min-h-[44px] items-center justify-between gap-[10px] [border-top:1px_solid_rgba(241,236,246,.10)] pt-[12px]">
            <div className="flex flex-col gap-[2px]">
              <span className="ml text-[10px]">Your Price</span>
              <div
                className="typ overflow-hidden font-mono text-[15px] whitespace-nowrap text-[#f3efe7] [border-right:2px_solid_#f2b89a]"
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
          </div>
        </GlowCard>
      </Reveal>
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
          <Reveal>
            <h2 className="h2">
              Start From a Playbook.
              <br />
              <span>Set Your Own Price.</span>
            </h2>
          </Reveal>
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
              <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-[16px] p-0">
                {shown.map((p, i) => (
                  <PlaybookCard key={p.name} playbook={p} index={i} />
                ))}
              </ul>
            ) : (
              <p className="m-0 text-[15px] text-[#9a96aa]">
                No sample {ind.label.toLowerCase()} playbook fixes {lever} yet. You can write your own.
              </p>
            );
          }}
        </PerIndustry>
      </div>
    </section>
  );
}
