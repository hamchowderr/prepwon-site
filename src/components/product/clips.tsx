import { AppClip, type ClipName } from "@/components/site/app-clip";
import { Reveal } from "@/components/site/motion";

function ClipSection({ title, sub, body, clip, label }: { title: string; sub: string; body: string; clip: ClipName; label: string }) {
  return (
    <section className="[border-top:1px_solid_rgba(241,236,246,.10)] p-[120px_0]">
      <div className="w flex flex-col gap-[40px]">
        <Reveal>
          <h2 className="h2 max-w-[1040px]">
            {title}
            <br />
            <span>{sub}</span>
          </h2>
        </Reveal>
        <p className="m-0 max-w-[720px] text-[18px] leading-[1.6] text-[#9a96aa]">{body}</p>
        <Reveal>
          <AppClip name={clip} label={label} />
        </Reveal>
      </div>
    </section>
  );
}

export function PracticeClip() {
  return (
    <ClipSection
      title="Practice the Call First."
      sub="prepwon Plays the Business Owner."
      body="Start a practice call from the report. The owner answers out loud, your questions stay beside you, and a review afterwards shows what you asked and what you missed."
      clip="practice-call"
      label="A practice call in prepwon: the owner's side of the talk, the questions from the report beside it, and the words both sides said."
    />
  );
}

export function FollowUpClip() {
  return (
    <ClipSection
      title="One Page After the Call."
      sub="They Choose Where to Start."
      body="Send the owner a page with the plan you talked about and a price beside each part. They switch parts on or off, and the total changes with them."
      clip="follow-up"
      label="A follow-up page made in prepwon: three services with prices, a switch beside each, and the total for the ones switched on."
    />
  );
}
