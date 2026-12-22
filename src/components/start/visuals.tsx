import { CircleCheck } from "@/components/site/check";
import type { Industry } from "@/components/home/industries";
import { PANEL } from "@/components/home/story";

/** Places each friend who joins with your link moves you up; the app uses the same number. */
export const SPOTS_PER_FRIEND = 5;

/** Your place in line, your share link, and a friend joining moves you up. */
export function PlaceInLine() {
  return (
    <div className={PANEL}>
      <span className="ml block text-[11px]">Waitlist · Your Place</span>
      <div className="mt-[10px] grid font-serif text-[64px] leading-none tracking-[-0.04em]">
        <span className="a1 [grid-area:1/1] opacity-0">#48</span>
        <span className="a2 [grid-area:1/1] text-[#f2b89a]">#43</span>
      </div>
      <div className="mt-[18px] flex min-w-0 items-center gap-[10px] rounded-[10px] [border:1px_solid_rgba(241,236,246,.10)] bg-[rgba(255,255,255,.03)] p-[10px_12px]">
        <span className="min-w-0 font-mono text-[13px] [overflow-wrap:anywhere] text-[#c9c5d6]">prepwon.com/start?ref=k7m2q9xa</span>
        <span className="ml-auto flex-none rounded-[6px] bg-[rgba(242,184,154,.14)] p-[3px_8px] text-[12px] font-semibold text-[#f2b89a]">
          Copy
        </span>
      </div>
      <div className="mt-[12px] grid">
        <div className="a1 flex items-center gap-[10px] rounded-[10px] [border:1px_solid_rgba(241,236,246,.10)] p-[10px_12px] text-[14px] text-[#9a96aa] opacity-0 [grid-area:1/1]">
          Share your link. Each friend who joins moves you up {SPOTS_PER_FRIEND} spots.
        </div>
        <div className="a2 flex items-center gap-[10px] rounded-[10px] [border:1px_solid_rgba(143,209,166,.35)] bg-[rgba(47,107,69,.18)] p-[10px_12px] text-[14px] [grid-area:1/1]">
          <CircleCheck />
          <span>
            A friend joined with your link. <b className="font-semibold">Up {SPOTS_PER_FRIEND} Spots.</b>
          </span>
        </div>
      </div>
      <p className="m-[14px_0_0] text-[13px] text-[#f2b89a]">We email you when your spot opens.</p>
    </div>
  );
}

const FADES = ["bf1", "bf2", "bf3", "bf4", "bf5"];

/** The services a rep starts from: the industry's playbook, ready to edit. */
export function Services({ ind }: { ind: Industry }) {
  return (
    <div className={PANEL}>
      <span className="ml block text-[11px]">Your Services · {ind.label} Playbook</span>
      <ul className="m-[14px_0_0] flex list-none flex-col gap-[10px] p-0 text-[14.5px]">
        {ind.brief.fits.map((fit, i) => (
          <li
            key={fit.name}
            className={`${FADES[i % FADES.length]} flex items-center gap-[10px] rounded-[10px] [border:1px_solid_rgba(241,236,246,.10)] bg-[rgba(255,255,255,.02)] p-[10px_12px]`}
          >
            <CircleCheck />
            {fit.name}
          </li>
        ))}
      </ul>
      <p className="m-[14px_0_0] text-[13px] text-[#f2b89a]">Edit them, or type your own services and prices.</p>
    </div>
  );
}
