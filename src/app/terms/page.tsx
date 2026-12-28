import type { Metadata } from "next";
import Link from "next/link";
import { DocumentPage, type DocumentSection } from "@/components/site/document";
import { PRIVACY_EMAIL, PRIVACY_HREF, TERMS_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: TERMS_HREF },
  description: "The rules for using prepwon: your account, call recordings, connected tools, the beta, and what we are responsible for.",
};

const SECTIONS: DocumentSection[] = [
  {
    id: "agreeing",
    title: "Agreeing to These Terms",
    body: (
      <p>
        prepwon is made by Otaku Solutions. By using prepwon.com or the app at app.prepwon.com you agree to these terms, for
        yourself and for the company you use it for. If you don&apos;t agree, please don&apos;t use it.
      </p>
    ),
  },
  {
    id: "what-prepwon-does",
    title: "What prepwon Does",
    body: (
      <p>
        prepwon reads your calendar, researches the businesses you are about to meet, writes a pre-call report, sends a
        notetaker to the call, suggests questions during it, and writes the notes and follow-up. It can add them to the CRM
        and chat apps you connect.
      </p>
    ),
  },
  {
    id: "beta",
    title: "The Beta",
    body: (
      <p>
        prepwon is in a closed beta. Access is by approval, features can change, and parts can stop working for a time. It is
        free during the beta. We&apos;ll tell you the price before anything costs money, and you choose whether to continue.
      </p>
    ),
  },
  {
    id: "your-account",
    title: "Your Account",
    body: (
      <ul>
        <li>Give us accurate information and keep access to your email safe, because sign-in codes go there.</li>
        <li>An account is for one person. Invite teammates to your company instead of sharing yours.</li>
        <li>You&apos;re responsible for what happens under your account.</li>
      </ul>
    ),
  },
  {
    id: "recording-calls",
    title: "Recording Calls",
    body: (
      <p>
        Laws on recording differ by place, and some require everyone on the call to agree. You&apos;re responsible for
        telling the people on your calls that a notetaker is recording and for getting any consent the law requires. You can
        take the notetaker off any call before it starts.
      </p>
    ),
  },
  {
    id: "your-content",
    title: "Your Content and Data",
    body: (
      <>
        <p>
          Your calls, contacts, services, prices, playbooks and notes stay yours. You let us process them to run prepwon for
          you, as our <Link href={PRIVACY_HREF}>Privacy Policy</Link> describes.
        </p>
        <p>Only add information about other people that you have the right to use.</p>
      </>
    ),
  },
  {
    id: "connected-tools",
    title: "Connected Tools",
    body: (
      <p>
        Calendars, CRMs, meeting apps, payment and chat tools belong to other companies and have their own terms. Connect only
        accounts you&apos;re allowed to connect. We aren&apos;t responsible for those tools, or for changes they make that
        affect prepwon.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    body: (
      <>
        <p>Don&apos;t use prepwon to:</p>
        <ul>
          <li>break the law, harass people or send spam;</li>
          <li>mislead someone about who you are or what they are agreeing to;</li>
          <li>break into, overload or copy the service, or get around its limits;</li>
          <li>resell access without our written permission.</li>
        </ul>
      </>
    ),
  },
  {
    id: "ai",
    title: "Reports and AI",
    body: (
      <p>
        Reports, questions, estimates and notes are written with AI from public information and from what is said on the call.
        They can be wrong or incomplete. Confirm them with the business before you act on them. They aren&apos;t legal,
        financial or tax advice.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    body: (
      <p>
        The prepwon software, website and name belong to Otaku Solutions or its suppliers. You may use them to run your own
        sales calls, but may not copy or make derivative works from them without our written permission.
      </p>
    ),
  },
  {
    id: "no-guarantees",
    title: "No Guarantees",
    body: (
      <p>
        prepwon is provided “as is” and “as available”. We don&apos;t guarantee specific results, sales or uninterrupted
        access.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    body: (
      <p>
        To the extent the law allows, Otaku Solutions is not liable for indirect, incidental, special, consequential or
        punitive damages from your use of prepwon. Our total liability is limited to the amount you paid for prepwon.
      </p>
    ),
  },
  {
    id: "ending-access",
    title: "Ending Access",
    body: (
      <p>
        You can stop using prepwon at any time and ask us to delete your company&apos;s data. We may suspend or end access if
        you break these terms.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law",
    body: <p>These terms are governed by the laws of the State of California, USA.</p>,
  },
  {
    id: "changes",
    title: "Changes and Contact",
    body: (
      <p>
        We may update these terms. Changes take effect when they&apos;re posted here, and the date at the top will change.
        For questions, email <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <DocumentPage
      current={TERMS_HREF}
      title="Terms of Service"
      note="Last updated: December 28, 2026"
      intro="The rules for using prepwon."
      sections={SECTIONS}
    />
  );
}
