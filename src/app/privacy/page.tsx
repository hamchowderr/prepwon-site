import type { Metadata } from "next";
import Link from "next/link";
import { DocumentPage, type DocumentSection } from "@/components/site/document";
import { HUBSPOT_SETUP_HREF, PRIVACY_EMAIL, PRIVACY_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: PRIVACY_HREF },
  description: "What prepwon collects from your calendar, calls and CRM, what it is used for, who processes it, and how to have it deleted.",
};

const email = <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>;

const SECTIONS: DocumentSection[] = [
  {
    id: "who-we-are",
    title: "Who We Are",
    body: (
      <>
        <p>
          prepwon is made by Otaku Solutions. This policy covers prepwon.com and the app at app.prepwon.com.
        </p>
        <p>
          For your own account, Otaku Solutions decides how your information is used. For the people your company meets,
          your company decides, and we handle their information on your company&apos;s behalf.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What We Collect",
    body: (
      <ul>
        <li>
          <strong>Your account:</strong> your name, work email, company, website, your answers on the beta form, and the
          services, prices and playbooks you add.
        </li>
        <li>
          <strong>Your calendar:</strong> event titles, times, guests, descriptions and meeting links. Access is read-only.
        </li>
        <li>
          <strong>Your calls:</strong> when the notetaker joins, the recording, the transcript, and the notes and numbers
          taken from them. Practice calls keep their sound and transcript too.
        </li>
        <li>
          <strong>The people you meet:</strong> their name, email, company and website from the booking, and public
          information about the business, such as its website, reviews, listings and ads.
        </li>
        <li>
          <strong>Tools you connect:</strong> what each one needs to do its job. Your CRM is covered below. Stripe is used
          to make pay links, and team chat apps to send you messages.
        </li>
        <li>
          <strong>Technical details:</strong> your IP address and browser details in requests to our servers, used to run the
          service and limit abuse.
        </li>
      </ul>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How We Use It",
    body: (
      <>
        <ul>
          <li>To write the pre-call report, join and transcribe the call, and write the notes and follow-up.</li>
          <li>To put reports and notes in the CRM and chat apps you connect.</li>
          <li>To sign you in, send service emails and answer you.</li>
          <li>To keep the service secure and fix problems.</li>
        </ul>
        <p>
          We don&apos;t sell personal information, use it for advertising, or use your calendar, calls or CRM data to train
          AI models.
        </p>
      </>
    ),
  },
  {
    id: "ai",
    title: "AI Processing",
    body: (
      <p>
        AI models write the reports, suggest questions during a call and summarize it. The research, transcript and details
        needed for that step are sent to the model provider listed below. AI can make mistakes, so check a report or note
        before you rely on it.
      </p>
    ),
  },
  {
    id: "recordings",
    title: "Call Recordings",
    body: (
      <p>
        The notetaker joins as a visible participant. Your company decides which calls it joins and is responsible for
        telling the people on the call and getting any consent the law requires. If you were on a call and want its recording
        removed, ask the company you spoke with, or email {email} and we&apos;ll pass your request to them.
      </p>
    ),
  },
  {
    id: "hubspot-and-other-crms",
    title: "HubSpot and Other CRMs",
    body: (
      <>
        <p>
          When your company connects a CRM, prepwon looks up a contact by the email on the booking, creates one when there is
          none, and adds the pre-call report and call notes to it. In HubSpot it reads that contact&apos;s name, email and
          prepwon&apos;s own properties, and writes only to those properties and to new notes. The{" "}
          <Link href={HUBSPOT_SETUP_HREF}>HubSpot setup guide</Link> lists each one.
        </p>
        <p>
          Composio holds the CRM sign-in. Disconnecting in prepwon ends the access. Contacts, notes and properties already in
          your CRM stay there.
        </p>
      </>
    ),
  },
  {
    id: "google",
    title: "Google Calendar Data",
    body: (
      <p>
        prepwon reads your Google Calendar events to find booked calls and prepare for them. prepwon&apos;s use and transfer
        of information received from Google APIs adheres to the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>,
        including the Limited Use requirements.
      </p>
    ),
  },
  {
    id: "who-we-share-it-with",
    title: "Who We Share It With",
    body: (
      <>
        <p>Only the providers that run the service, and only what each one needs:</p>
        <ul>
          <li>Hostinger and Vercel, for the servers that run the app and the website.</li>
          <li>Turso, for the databases.</li>
          <li>Cloudflare, for practice call sound.</li>
          <li>Recall.ai, for calendar reading, the notetaker, recordings and transcripts.</li>
          <li>LiveKit, for practice calls and their speech.</li>
          <li>Anthropic, through Vercel&apos;s AI Gateway, for the AI models.</li>
          <li>Firecrawl and Google PageSpeed, for research on public websites.</li>
          <li>Composio, for connections to HubSpot, GoHighLevel, Salesforce and Stripe.</li>
          <li>toSend, for email.</li>
          <li>Gravatar and Google, for guests&apos; pictures. Gravatar gets a scrambled form of the email; Google gets the website address.</li>
        </ul>
        <p>
          The CRM, payment and chat tools you connect receive what you ask prepwon to put there. We may also share
          information when the law requires it.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        The app uses cookies to keep you signed in and to remember your company, theme and layout. We don&apos;t use
        advertising or tracking cookies.
      </p>
    ),
  },
  {
    id: "how-long-we-keep-it",
    title: "How Long We Keep It",
    body: (
      <p>
        We keep your company&apos;s information while it uses prepwon. An owner can delete a call&apos;s recording in the
        app at any time, and can email {email} to have a call, a contact or the whole company account deleted. After that we
        keep only what we need for legal, tax or accounting reasons.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "Your Choices and Rights",
    body: (
      <>
        <p>You can ask us to show you the information we hold about you, correct it, delete it, or limit how we use it.</p>
        <p>
          Email {email} and we&apos;ll reply within 30 days. Depending on where you live, such as the EU, the UK or
          California, the law may give you further rights.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>prepwon is for businesses. We don&apos;t knowingly collect information from anyone under 16.</p>,
  },
  {
    id: "changes",
    title: "Changes and Contact",
    body: (
      <p>
        If this policy changes, we&apos;ll update this page and its date, and email account owners when the change is
        significant. For questions or requests, email {email}.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <DocumentPage
      current={PRIVACY_HREF}
      title="Privacy Policy"
      note="Last updated: December 28, 2026"
      intro="What prepwon collects, what it is used for, who processes it, and how to have it deleted."
      sections={SECTIONS}
    />
  );
}
