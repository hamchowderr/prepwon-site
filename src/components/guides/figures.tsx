import { CircleCheck } from "lucide-react";
import { PANEL } from "@/components/home/story";
import type { Figure } from "@/lib/guides/types";
import { cn } from "@/lib/utils";

function Caption({ children }: { children: React.ReactNode }) {
  return <p className="m-[16px_0_0] text-[14px] leading-[1.5] text-[#9a96aa]">{children}</p>;
}

const ROW = "rounded-[12px] [border:1px_solid_rgba(241,236,246,.10)]";
const BIG = "font-serif tracking-[-0.03em] text-[#f2b89a]";

function Pair({ items, caption }: Extract<Figure, { kind: "pair" }>) {
  return (
    <div className={PANEL}>
      <div className="flex flex-col gap-[10px]">
        {items.map(({ name, value, line }) => (
          <div key={name} className={cn(ROW, "flex flex-col p-[16px_20px]")}>
            <span className="text-[14px] font-semibold">{name}</span>
            <span className={cn(BIG, "text-[38px] leading-[1.15]")}>{value}</span>
            <span className="text-[13.5px] leading-[1.4] text-[#9a96aa]">{line}</span>
          </div>
        ))}
      </div>
      <Caption>{caption}</Caption>
    </div>
  );
}

/** `on` of `total` dots lit, in full rows. */
function Share({ value, label, on, total, caption }: Extract<Figure, { kind: "share" }>) {
  return (
    <div className={PANEL}>
      <p className="m-[0_0_18px] flex items-center gap-[14px]">
        <span className={cn(BIG, "flex-none text-[56px] leading-[1]")}>{value}</span>
        <span className="text-[15px] leading-[1.35] font-semibold">{label}</span>
      </p>
      <div role="img" aria-label={`${on} of ${total} dots filled`} className={cn("grid", total === 100 ? "grid-cols-20 gap-[5px]" : "grid-cols-10 gap-[7px]")}>
        {Array.from({ length: total }, (_, i) => (
          <i
            key={i}
            className={cn(
              "aspect-square rounded-full",
              i < on ? "bg-[linear-gradient(180deg,#f6c7ad,#eeaa88)]" : "[border:1px_solid_rgba(241,236,246,.22)]",
            )}
          />
        ))}
      </div>
      <Caption>{caption}</Caption>
    </div>
  );
}

function List({ title, rows, caption }: Extract<Figure, { kind: "list" }>) {
  return (
    <div className={PANEL}>
      <span className="text-[14px] font-semibold">{title}</span>
      <ul className="m-[16px_0_0] flex list-none flex-col gap-[8px] p-0">
        {rows.map((row) => (
          <li key={row} className={cn(ROW, "flex items-center gap-[14px] p-[14px_16px] text-[15.5px] leading-[1.4] font-semibold")}>
            <CircleCheck aria-hidden="true" className="size-[19px] flex-none text-[#f2b89a]" strokeWidth={1.75} />
            {row}
          </li>
        ))}
      </ul>
      <Caption>{caption}</Caption>
    </div>
  );
}

function Agree({ number, seenIn }: Extract<Figure, { kind: "agree" }>) {
  const rows = [
    ["What You Agree On", number],
    ["Where the Owner Sees It", seenIn],
    ["What You Report", "The same number"],
  ];
  return (
    <div className={PANEL}>
      <span className="text-[14px] font-semibold">One Number They Can Check</span>
      <dl className="m-[16px_0_0] flex flex-col gap-[8px]">
        {rows.map(([label, value]) => (
          <div key={label} className={cn(ROW, "flex flex-col gap-[2px] p-[12px_16px]")}>
            <dt className="text-[13.5px] text-[#9a96aa]">{label}</dt>
            <dd className="m-0 font-serif text-[24px] leading-[1.2] tracking-[-0.02em] text-[#f3efe7]">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The picture beside a question. */
export function GuideFigure({ figure }: { figure: Figure }) {
  switch (figure.kind) {
    case "pair":
      return <Pair {...figure} />;
    case "share":
      return <Share {...figure} />;
    case "list":
      return <List {...figure} />;
    case "agree":
      return <Agree {...figure} />;
  }
}
