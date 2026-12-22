import { CalendarClock, ThermometerSnowflake, Users, Wrench } from "lucide-react";
import { PANEL } from "@/components/home/story";
import { cn } from "@/lib/utils";

function Caption({ children }: { children: React.ReactNode }) {
  return <p className="m-[16px_0_0] text-[14px] leading-[1.5] text-[#9a96aa]">{children}</p>;
}

/** `on` of `total` dots lit, in full rows. */
function Dots({ total, on, label, wide = false }: { total: number; on: number; label: string; wide?: boolean }) {
  return (
    <div role="img" aria-label={label} className={cn("grid", wide ? "grid-cols-20 gap-[5px]" : "grid-cols-10 gap-[7px]")}>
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
  );
}

function BigNumber({ value, label }: { value: string; label: string }) {
  return (
    <p className="m-[0_0_18px] flex items-baseline gap-[12px]">
      <span className="font-serif text-[56px] leading-[1] tracking-[-0.04em] text-[#f2b89a]">{value}</span>
      <span className="text-[15px] leading-[1.35] font-semibold">{label}</span>
    </p>
  );
}

/** Two sales in one company. */
export function TwoSales() {
  const sales = [
    { name: "A Repair", value: "$390", line: "Average residential service ticket", Icon: Wrench },
    { name: "A New System", value: "Thousands", line: "Usually sold in the home, with a quote", Icon: ThermometerSnowflake },
  ];
  return (
    <div className={PANEL}>
      <div className="flex flex-col gap-[10px]">
        {sales.map(({ name, value, line, Icon }) => (
          <div key={name} className="flex items-center gap-[16px] rounded-[14px] p-[16px_18px] [border:1px_solid_rgba(241,236,246,.10)]">
            <span className="flex size-[42px] flex-none items-center justify-center rounded-[11px] bg-[rgba(242,184,154,.12)] text-[#f2b89a]">
              <Icon aria-hidden="true" className="size-[20px]" strokeWidth={1.75} />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-[14px] font-semibold">{name}</span>
              <span className="font-serif text-[36px] leading-[1.15] tracking-[-0.03em] text-[#f2b89a]">{value}</span>
              <span className="text-[13.5px] leading-[1.4] text-[#9a96aa]">{line}</span>
            </span>
          </div>
        ))}
      </div>
      <Caption>A gap in one says little about the other.</Caption>
    </div>
  );
}

export function BookedCalls() {
  return (
    <div className={PANEL}>
      <BigNumber value="38%" label="of calls booked by HVAC companies" />
      <Dots total={100} on={38} label="38 of 100 calls booked" wide />
      <Caption>Shops in any trade with fewer than five technicians booked 24%.</Caption>
    </div>
  );
}

export function QuotesSold() {
  return (
    <div className={PANEL}>
      <BigNumber value="11" label="of 20 quotes don't sell at a 45% close rate" />
      <Dots total={20} on={9} label="9 of 20 quotes sold" />
      <Caption>Filled: 9 sold. Open: 11 to ask about.</Caption>
    </div>
  );
}

export function PlansOffered() {
  const asks = [
    { text: "How many people are on a plan?", Icon: Users },
    { text: "Who books their visits?", Icon: CalendarClock },
  ];
  return (
    <div className={PANEL}>
      <BigNumber value="72%" label="of HVAC contractors surveyed offer a maintenance plan" />
      <div className="h-[10px] overflow-hidden rounded-full bg-[rgba(241,236,246,.10)]">
        <i className="block h-full w-[72%] rounded-full bg-[linear-gradient(90deg,#eeaa88,#f6c7ad)]" />
      </div>
      <ul className="m-[18px_0_0] flex list-none flex-col gap-[8px] p-0">
        {asks.map(({ text, Icon }) => (
          <li key={text} className="flex items-center gap-[12px] rounded-[12px] p-[12px_14px] text-[14.5px] font-semibold [border:1px_solid_rgba(241,236,246,.10)]">
            <Icon aria-hidden="true" className="size-[17px] flex-none text-[#f2b89a]" strokeWidth={1.75} />
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OneNumber() {
  const rows = [
    ["What You Agree On", "Jobs booked per week"],
    ["Where the Owner Sees It", "Their own schedule"],
    ["What You Report", "The same number"],
  ];
  return (
    <div className={PANEL}>
      <span className="text-[14px] font-semibold">One Number They Can Check</span>
      <dl className="m-[16px_0_0] flex flex-col gap-[8px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex flex-col gap-[2px] rounded-[12px] p-[12px_16px] [border:1px_solid_rgba(241,236,246,.10)]">
            <dt className="text-[13.5px] text-[#9a96aa]">{label}</dt>
            <dd className="m-0 font-serif text-[24px] leading-[1.2] tracking-[-0.02em] text-[#f3efe7]">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
