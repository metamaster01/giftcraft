import type { Metadata } from "next";
import { LegalList, LegalSection, LegalShell, PolicyLink, type LegalTocItem } from "@/components/legal/LegalShell";
import { BRAND, LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${BRAND.name}`,
  description: `How ${BRAND.name} collects, uses, protects, and deletes your personal data, photos, and messages under India's DPDP Act, 2023.`,
};

const TOC: LegalTocItem[] = [
  { id: "who-we-are", label: "Who we are" },
  { id: "what-we-collect", label: "What we collect & for how long" },
  { id: "drafts-and-deletion", label: "Drafts & auto-deletion" },
  { id: "who-else-sees-it", label: "Who else sees your data" },
  { id: "transfers", label: "Transfers outside India" },
  { id: "your-rights", label: "Your rights" },
  { id: "someone-else-photo", label: "Someone else's photo" },
  { id: "children", label: "Children's privacy" },
  { id: "security", label: "How we protect your data" },
  { id: "storage", label: "Cookies & browser storage" },
  { id: "grievance", label: "Grievance & Data Protection Board" },
  { id: "changes", label: "Changes to this policy" },
];

const DATA_ROWS = [
  {
    what: "Recipient's name, relationship & age (if entered)",
    why: "To personalize and build the gift you created.",
    retention: `Live gift: ${LEGAL.linkDays} days. Then deleted automatically.`,
    basis: "Voluntarily provided for this purpose (Section 7(a)).",
  },
  {
    what: "Written messages, captions & prompt answers",
    why: "To display them inside your gift.",
    retention: `Live gift: ${LEGAL.linkDays} days. Then deleted automatically.`,
    basis: "Section 7(a).",
  },
  {
    what: "Photos & optional voice notes you upload",
    why: "To show and play them inside your gift.",
    retention: `Before checkout: kept only in your browser. Paid gift: deleted after the ${LEGAL.linkDays}-day gift lifetime ends.`,
    basis: "Section 7(a).",
  },
  {
    what: "Phone number & email address at checkout",
    why: "To send you your gift link, receipt/invoice, and help if a payment fails.",
    retention: "Kept with your order while active, and on tax invoices as required by law.",
    basis: "Needed to deliver your purchase; messaging consent where applicable (Section 6).",
  },
  {
    what: "Payment reference, amount & status",
    why: "To confirm your payment, publish your gift, and process refunds if needed.",
    retention: "Retained as long as accounting and tax laws require.",
    basis: "Legal obligation.",
  },
  {
    what: "Tax invoice details (if issued)",
    why: "To issue a valid invoice and keep legally required records.",
    retention: "At least 72 months, as required under Section 36 of the CGST Act.",
    basis: "Legal obligation.",
  },
  {
    what: "Technical & error logs (browser type, IP address, timestamps)",
    why: "To prevent abuse, secure uploads/payments, and fix bugs.",
    retention: "Short operational windows (typically 14–90 days).",
    basis: "Security and reliability of the service.",
  },
];

export default function PrivacyPage() {
  return (
    <LegalShell
      active="privacy"
      tint="sky"
      eyebrow="Privacy"
      titleHighlight="Privacy"
      titleAfter=" Policy"
      intro={`Your memories are personal. This policy explains exactly what ${BRAND.name} handles, why we need it, how long we keep it, and how you can ask us to delete it — written to align with India's Digital Personal Data Protection Act, 2023 (DPDP Act).`}
      shortVersion={[
        <>We never sell your personal data, photos, or messages to anyone.</>,
        <>Your gift lives at a private, unsearchable link and expires after {LEGAL.linkDays} days.</>,
        <>Drafts you build stay inside your own browser until you choose to check out.</>,
        <>We never see your UPI PIN, card number, or bank details — your payment gateway handles them.</>,
        <>Ask anytime to view, correct, or delete your data. We aim to reply within 7 days.</>,
      ]}
      toc={TOC}
      contactTitle="Privacy questions or data requests"
      contactNote="Include your gift link or payment reference so we can locate the right record without asking for unnecessary identity documents."
      showGrievance
    >
      <LegalSection id="who-we-are" number={1} title="Who we are" tint="sky">
        <p>
          <strong className="text-ink">{BRAND.name}</strong> is operated by{" "}
          <strong className="text-ink">{LEGAL.legalName}</strong>, {LEGAL.address}. Under India&apos;s{" "}
          <strong className="text-ink">Digital Personal Data Protection Act, 2023</strong> and the{" "}
          <strong className="text-ink">DPDP Rules, 2025</strong>, we act as the{" "}
          <strong className="text-ink">Data Fiduciary</strong> for the personal data you share with us, and you are the{" "}
          <strong className="text-ink">Data Principal</strong>.
        </p>
      </LegalSection>

      <LegalSection id="what-we-collect" number={2} title="What we collect, why, and for how long" tint="sky">
        <p>
          Because you do not create an account on {BRAND.name}, we only handle the information needed to build, deliver,
          and support your gift.
        </p>

        <p className="text-xs font-bold tracking-wide text-ink/70 uppercase sm:hidden">
          Swipe the table sideways to see every column →
        </p>

        <div className="overflow-x-auto rounded-2xl border-2 border-ink bg-white">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-ink bg-sun-soft text-ink">
                <th className="px-4 py-3 font-display text-sm font-extrabold">What</th>
                <th className="px-4 py-3 font-display text-sm font-extrabold">Why we need it</th>
                <th className="px-4 py-3 font-display text-sm font-extrabold">How long we keep it</th>
                <th className="px-4 py-3 font-display text-sm font-extrabold">Legal basis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/15 text-ink-soft">
              {DATA_ROWS.map((row) => (
                <tr key={row.what} className="align-top odd:bg-cream/50">
                  <td className="px-4 py-3 font-semibold text-ink">{row.what}</td>
                  <td className="px-4 py-3">{row.why}</td>
                  <td className="px-4 py-3">{row.retention}</td>
                  <td className="px-4 py-3">{row.basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          <strong className="text-ink">Payment credentials:</strong> We never receive or store your UPI PIN, card
          number, CVV, or netbanking password. Those are entered directly on our secure payment processor&apos;s page.
        </p>
      </LegalSection>

      <LegalSection id="drafts-and-deletion" number={3} title="Local drafts and automatic deletion" tint="sky">
        <p>
          While you build and preview a gift, your draft stays <strong className="text-ink">on your own device</strong>{" "}
          (using browser <code className="rounded bg-cream-deep px-1.5 py-0.5 text-sm font-semibold text-ink">localStorage</code>{" "}
          for text choices and <code className="rounded bg-cream-deep px-1.5 py-0.5 text-sm font-semibold text-ink">IndexedDB</code>{" "}
          for photos). It is not uploaded to publish a live link until you choose to proceed at checkout.
        </p>
        <p>
          Once published, your gift lives at a private, unsearchable link for{" "}
          <strong className="text-ink">{LEGAL.linkDays} days</strong>. After {LEGAL.linkDays} days, the gift expires and
          is scheduled for automatic removal along with its uploaded photos and voice notes. Routine encrypted backups
          may hold copies briefly until they rotate out.
        </p>
      </LegalSection>

      <LegalSection id="who-else-sees-it" number={4} title="Who else sees your information" tint="sky">
        <p>
          We <strong className="text-ink">never sell or rent</strong> your personal data. We share only what is strictly
          necessary with trusted service providers who help us run {BRAND.name}:
        </p>
        <LegalList
          items={[
            <>
              <strong className="text-ink">Payment gateway:</strong> processes your UPI, card, or netbanking payment.
              Their own privacy policy governs the payment step.
            </>,
            <>
              <strong className="text-ink">Hosting &amp; storage providers:</strong> store and serve the site, live gift
              pages, and uploaded media securely on our behalf.
            </>,
            <>
              <strong className="text-ink">Email &amp; messaging providers:</strong> send your published gift link,
              receipt, or support replies to the email or phone number you give us at checkout.
            </>,
            <>
              <strong className="text-ink">Legal authorities:</strong> only when strictly required by applicable law or
              a valid court order.
            </>,
          ]}
        />
        <p>
          If we ever add optional analytics or advertising tags in the future, we will update this page clearly and keep
          them off private gift-opening pages.
        </p>
      </LegalSection>

      <LegalSection id="transfers" number={5} title="Information processed outside India" tint="sky">
        <p>
          Some cloud hosting, email, or payment infrastructure providers may process data on servers outside India.
          Under Section 16 of the DPDP Act, transfers are permitted to countries not restricted by the Central
          Government. If those rules change, we will adapt our setup and update this policy.
        </p>
      </LegalSection>

      <LegalSection id="your-rights" number={6} title="Your rights under the DPDP Act" tint="sky">
        <p>As a Data Principal, you can ask us at any time to:</p>
        <LegalList
          items={[
            "Show you what personal data of yours we hold and who we have shared it with.",
            "Correct or update anything inaccurate or incomplete.",
            "Erase your personal data where we are not legally required to retain it.",
            "Withdraw consent for optional uses (such as non-essential messages).",
            "Raise a grievance if you are unhappy with how we handled your information.",
            "Nominate someone to exercise these rights on your behalf if you become unable to act.",
          ]}
        />
        <p>
          To make a request, email{" "}
          <a
            href={`mailto:${LEGAL.email}`}
            className="font-bold text-ink underline decoration-pink decoration-2 underline-offset-4 hover:text-pink"
          >
            {LEGAL.email}
          </a>{" "}
          with your gift link or payment reference. We aim to reply within <strong className="text-ink">7 days</strong>.
        </p>
        <p>
          Two practical limits: we cannot erase tax records that Indian law requires us to keep, and we cannot un-open a
          link that a recipient has already viewed.
        </p>
      </LegalSection>

      <LegalSection id="someone-else-photo" number={7} title="If someone else's photo is in a gift" tint="sky">
        <p>
          Because gifts are made for someone else, they often include another person&apos;s name or photographs. When you
          build a gift, you confirm that you have permission to use those details.
        </p>
        <p>
          If your name, voice, or photo appears in a gift you did not consent to, contact us with the link. We will
          review promptly and take the gift down if your privacy has been violated.
        </p>
      </LegalSection>

      <LegalSection id="children" number={8} title="Children's privacy" tint="sky">
        <p>
          You must be 18 or older to buy a gift on {BRAND.name}. If you create a gift for a child, you confirm you are
          their parent or legal guardian, or have their permission to use the child&apos;s name, age, and photos. We do
          not intentionally track children or show them targeted ads. If you believe a child has submitted personal data
          to us directly, contact us and we will remove it.
        </p>
      </LegalSection>

      <LegalSection id="security" number={9} title="How we protect your information" tint="sky">
        <LegalList
          items={[
            "All pages and uploads are served over encrypted HTTPS connections.",
            "Published gifts use private, non-guessable links that are not listed or indexed publicly.",
            "We apply rate limits, origin checks, and restricted administrative access to protect stored gifts.",
            `Live gifts and uploaded media expire automatically after ${LEGAL.linkDays} days.`,
          ]}
        />
        <p>
          No online service can guarantee absolute security. If a personal data breach ever affects you, we will notify
          you and the Data Protection Board of India as required under the DPDP Rules, clearly explaining what happened
          and what steps to take.
        </p>
      </LegalSection>

      <LegalSection id="storage" number={10} title="Cookies and browser storage" tint="sky">
        <p>
          {BRAND.name} uses browser storage (<code className="rounded bg-cream-deep px-1.5 py-0.5 text-sm font-semibold text-ink">localStorage</code>{" "}
          and <code className="rounded bg-cream-deep px-1.5 py-0.5 text-sm font-semibold text-ink">IndexedDB</code>) to
          remember your gift draft while you create and preview it on your device. You can clear this anytime through
          your browser settings — doing so will only clear unsaved local drafts.
        </p>
      </LegalSection>

      <LegalSection id="grievance" number={11} title="Grievance Officer and Data Protection Board" tint="sky">
        <p>
          For any privacy complaint or request, write to our Grievance Officer (contact card below). We acknowledge
          complaints within <strong className="text-ink">24 hours</strong> and work to resolve them within{" "}
          <strong className="text-ink">15 days</strong>.
        </p>
        <p>
          If you are not satisfied with our resolution, you also have the right to file a complaint with the{" "}
          <strong className="text-ink">Data Protection Board of India</strong> established under the DPDP Act, 2023. For
          billing or order rules, see our <PolicyLink href="/terms">Terms of Service</PolicyLink> and{" "}
          <PolicyLink href="/refunds">Refund Policy</PolicyLink>.
        </p>
      </LegalSection>

      <LegalSection id="changes" number={12} title="Changes to this policy" tint="sky">
        <p>
          When we change how we handle personal information, we will update this page and its &ldquo;Updated&rdquo; date
          above. If a change is significant, we will highlight it clearly on this page.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
