import Link from "next/link";
import { FIXES, INDUSTRY_PLAYBOOKS, LEVER_ORDER, fixesFor } from "@/lib/library";

/** Top of /playbooks: what a new account starts with. */
export function LibraryHero() {
  return (
    <section className="relative p-[76px_0_70px]">
      <div className="w flex flex-col gap-[26px]">
        <h1 className="h1 up d1 m-0 max-w-[900px] font-serif text-[84px] leading-[.98] font-normal tracking-[-0.055em] max-[760px]:text-[52px]">
          Every Playbook You{" "}
          <span className="bg-[linear-gradient(100deg,#f2b89a_10%,#e9e2f2_90%)] bg-clip-text pr-[.06em] text-transparent italic [-webkit-background-clip:text]">
            Start
          </span>{" "}
          With.
        </h1>
        <p className="up d2 m-0 max-w-[620px] text-[18px] leading-[1.6] text-[#9a96aa]">
          Your account starts with {FIXES.length} services you can sell and the usual numbers for{" "}
          {INDUSTRY_PLAYBOOKS.length} industries. Add the services you sell, put in your price, and prepwon
          suggests them on calls.
        </p>
        <div className="up d3 flex flex-wrap gap-[12px]">
          <Link href="/start" className="b bp text-[#1e2033]">
            Start Free <span aria-hidden="true">→</span>
          </Link>
          <a href="#industries" className="b bg">
            See Every Industry
          </a>
        </div>
      </div>
    </section>
  );
}

/** Every service, grouped by the number it moves. Open rows, no boxes. */
export function ServiceList() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-[90px] p-[30px_0_90px]">
      <div className="w flex flex-col gap-[40px]">
        <h2 id="services-title" className="h2">
          {FIXES.length} Services.
          <br />
          <span>Grouped by the Number They Move.</span>
        </h2>
        <div className="flex flex-col">
          {LEVER_ORDER.map(({ lever, label }) => {
            const fixes = fixesFor(lever);
            return (
              <div
                key={lever}
                data-testid="service-group"
                className="grid grid-cols-[220px_1fr] gap-[24px] [border-top:1px_solid_rgba(241,236,246,.10)] py-[22px] max-[760px]:grid-cols-1 max-[760px]:gap-[10px]"
              >
                <h3 className="m-0 pt-[6px] leading-none">
                  <span className="ml text-[11.5px] text-[#f2b89a]">
                    {`${label} · ${fixes.length}`}
                  </span>
                </h3>
                <ul className="m-0 flex list-none flex-col gap-[16px] p-0">
                  {fixes.map((f) => (
                    <li key={f.name} data-testid="service" className="flex flex-col gap-[2px]">
                      <span className="font-serif text-[24px] leading-[1.15] tracking-[-0.03em] text-[#f3efe7]">{f.name}</span>
                      <span className="text-[15px] text-[#9a96aa]">{f.does}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Every industry with a starter playbook, as an open list in columns (no boxes, no orphan row). */
export function IndustryList() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="scroll-mt-[90px] p-[0_0_40px]">
      <div className="w flex flex-col gap-[32px]">
        <div className="flex flex-wrap items-end justify-between gap-[32px]">
          <h2 id="industries-title" className="h2">
            {INDUSTRY_PLAYBOOKS.length} Industries.
            <br />
            <span>Usual Numbers Ready.</span>
          </h2>
          <p className="m-0 max-w-[380px] text-[16px] leading-[1.6] text-[#9a96aa]">
            Each one holds the usual leads, close rate, repeat purchases, average sale and margin for that kind
            of business, so the pre-call report can show which number is weakest.
          </p>
        </div>
        <ul className="m-0 list-none columns-4 gap-[32px] p-0 max-[1000px]:columns-3 max-[760px]:columns-2 max-[760px]:gap-[20px]">
          {INDUSTRY_PLAYBOOKS.map((name) => (
            <li
              key={name}
              data-testid="industry"
              className="break-inside-avoid [border-top:1px_solid_rgba(241,236,246,.10)] py-[12px] text-[16px] text-[#f3efe7]"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
