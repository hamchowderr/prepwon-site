import type { Metadata } from "next";
import { DocumentPage, type DocumentSection } from "@/components/site/document";
import { APP_URL, HUBSPOT_SETUP_HREF, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "HubSpot Setup Guide",
  alternates: { canonical: HUBSPOT_SETUP_HREF },
  description: "Connect HubSpot to prepwon, see what it adds to your contacts, and disconnect or uninstall it.",
};

/** A picture of the app, filled with example data. */
function Shot({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/setup/hubspot/${src}.webp`}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      className="mt-[6px] h-auto w-full rounded-[14px] [border:1px_solid_rgba(241,236,246,.14)]"
    />
  );
}

const HUBSPOT_UNINSTALL = "https://knowledge.hubspot.com/integrations/connect-apps-to-hubspot";

const SECTIONS: DocumentSection[] = [
  {
    id: "what-it-does",
    title: "What It Does",
    body: (
      <ul>
        <li>Before a call, it adds the pre-call report to the contact: what the research found, the questions to open with and the likely problems to confirm.</li>
        <li>After a call, it adds the call notes: the summary, what was agreed and the next steps.</li>
        <li>It creates the contact when nobody in HubSpot has the email on the booking.</li>
      </ul>
    ),
  },
  {
    id: "before-you-start",
    title: "Before You Start",
    body: (
      <ul>
        <li>A prepwon account where you are an owner of the company.</li>
        <li>A HubSpot user with Super Admin or App Marketplace access permissions.</li>
        <li>A calendar connected to prepwon, because reports are written for the calls booked on it.</li>
      </ul>
    ),
  },
  {
    id: "connect",
    title: "Connect HubSpot",
    body: (
      <>
        <ol>
          <li>
            Sign in to <a href={`${APP_URL}/app/connections?open=hubspot`}>prepwon</a> and open <strong>Connections</strong>.
          </li>
          <li>
            Under <strong>CRM</strong>, choose <strong>HubSpot</strong>, then <strong>Connect HubSpot</strong>.
          </li>
          <li>Sign in to HubSpot and choose the account to connect.</li>
          <li>Review the permissions and approve them. You come back to prepwon.</li>
          <li>
            HubSpot now shows <strong>Connected</strong> with today&apos;s date.
          </li>
        </ol>
        <Shot src="connect" width={1330} height={425} alt="The HubSpot card in prepwon, marked Not Connected, with a Connect HubSpot button." />
        <Shot src="connected" width={1330} height={425} alt="The HubSpot card in prepwon, marked Connected, with the date and a Disconnect button." />
      </>
    ),
  },
  {
    id: "permissions",
    title: "What It Can Read and Write",
    body: (
      <>
        <ul>
          <li>
            <strong>Read contacts:</strong> finds the contact with the email on the booking, and reads its name, email and
            prepwon&apos;s own properties.
          </li>
          <li>
            <strong>Write contacts:</strong> creates a missing contact with its email and name, fills in prepwon&apos;s own
            properties, and adds notes.
          </li>
          <li>
            <strong>Read and write contact properties:</strong> checks whether prepwon&apos;s properties exist, and creates
            them the first time.
          </li>
        </ul>
        <p>It doesn&apos;t change any other property of a contact, and doesn&apos;t use companies, deals or tickets.</p>
      </>
    ),
  },
  {
    id: "use",
    title: "Use It",
    body: (
      <>
        <p>Reports and notes are added on their own:</p>
        <ul>
          <li>
            A sales call is booked on your calendar. When its report is finished, a note named <strong>Prepwon Report</strong>{" "}
            is added to the contact, and the call in prepwon shows <strong>In Your CRM</strong>.
          </li>
          <li>
            The call ends. Its notes are added to the same contact, and prepwon shows <strong>Saved To CRM</strong>.
          </li>
        </ul>
        <Shot src="calls" width={1920} height={1200} alt="The Calls page in prepwon with six booked calls, each marked In Your CRM." />
        <Shot src="after-the-call" width={1920} height={1200} alt="A finished call in prepwon with its call notes marked Saved To CRM." />
        <p>Three contact properties can be used in HubSpot lists and views:</p>
        <ul>
          <li>
            <strong>Prepwon Report Status:</strong> Ready or Incomplete.
          </li>
          <li>
            <strong>Prepwon Focus:</strong> where the report suggests starting.
          </li>
          <li>
            <strong>Prepwon Likely Problems:</strong> the problems to confirm on the call.
          </li>
        </ul>
        <p>When a company has connected more than one CRM, prepwon uses the one connected last.</p>
      </>
    ),
  },
  {
    id: "disconnect",
    title: "Disconnect HubSpot",
    body: (
      <>
        <ol>
          <li>
            In prepwon, open <strong>Connections</strong> and choose <strong>HubSpot</strong>.
          </li>
          <li>
            Choose <strong>Disconnect</strong>.
          </li>
        </ol>
        <p>New reports and notes stop going to HubSpot. Contacts, notes and properties already there stay.</p>
      </>
    ),
  },
  {
    id: "uninstall",
    title: "Uninstall From HubSpot",
    body: (
      <>
        <p>
          In HubSpot, open your connected apps, find Prepwon, then choose <strong>Actions</strong> and{" "}
          <strong>Uninstall</strong>. HubSpot&apos;s <a href={HUBSPOT_UNINSTALL}>guide to connected apps</a> shows each step.
        </p>
        <p>
          prepwon loses access. Contacts, notes and properties already in HubSpot stay, and your reports and notes in
          prepwon aren&apos;t affected.
        </p>
      </>
    ),
  },
  {
    id: "help",
    title: "Get Help",
    body: (
      <>
        <p>
          If the card says the sign-in stopped working, choose <strong>Reconnect</strong>. For anything else, email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </>
    ),
  },
];

export default function HubSpotSetupPage() {
  return (
    <DocumentPage
      current="/integrations"
      title="HubSpot Setup Guide"
      intro="Connect HubSpot, and each pre-call report and set of call notes is added to the matching contact."
      sections={SECTIONS}
    />
  );
}
