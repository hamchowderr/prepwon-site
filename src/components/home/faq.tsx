import { Faq, type Question } from "@/components/site/faq";
import { Reveal } from "@/components/site/motion";

const QUESTIONS: Question[] = [
  {
    q: "Where Does the Research Come From?",
    a: "Their website, reviews and listings, your booking form, and what usually goes wrong in their industry. Each finding names its source, and what can't be found becomes a question for the call.",
  },
  {
    q: "Does the Prospect See the AI?",
    a: "They see a notetaker named after you. Its camera shows only the numbers they gave you.",
  },
  {
    q: "Is There a Desktop App?",
    a: "Yes, for Windows, Mac and Linux, and it is coming soon. It keeps the owner's numbers, the gaps and your questions beside the meeting. On Windows and Macs with Apple chips it also records the call on your own computer, so no notetaker joins. Until then, prepwon works in your browser.",
  },
  {
    q: "Do I Need a Credit Card?",
    a: "No. prepwon is free during the beta, and nothing needs a card.",
  },
  {
    q: "Who Is It For?",
    a: "Automation and AI agencies: the builders who sell automations, voice agents and CRM setups to small businesses, whether you work alone or with a sales team.",
  },
];

export function HomeFaq() {
  return (
    <section className="[border-top:1px_solid_rgba(241,236,246,.10)] p-[110px_0]">
      <div className="w grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-[48px]">
        <Reveal>
          <h2 className="h2 text-[52px] max-[760px]:text-[42px]">
            Good Questions.
            <br />
            <span>Plain Answers.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Faq tone="night" questions={QUESTIONS} />
        </Reveal>
      </div>
    </section>
  );
}
