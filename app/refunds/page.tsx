import type { Metadata } from "next";
import { LegalList, LegalSection, LegalShell, PolicyLink, type LegalTocItem } from "@/components/legal/LegalShell";
import { BRAND, LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Refund & Cancellation Policy — ${BRAND.name}`,
  description: `Clear, fair refund and cancellation rules for personalized digital gifts on ${BRAND.name}.`,
};

const TOC: LegalTocItem[] = [
  { id: "pending-payment", label: "Money debited, payment failed" },
  { id: "full-refund", label: "When you get a full refund" },
  { id: "no-refund", label: "When we cannot refund" },
  { id: "cancelling", label: "Cancelling an order" },
  { id: "how-to-ask", label: "How to request a refund" },
  { id: "timeline", label: "How long refunds take" },
];

export default function RefundsPage() {
  return (
    <LegalShell
      active="refunds"
      tint="mint"
      eyebrow="Refunds"
      titleHighlight="Refund"
      titleAfter=" & Cancellation Policy"
      intro={`Every ${BRAND.name} gift is generated personally the moment your payment is confirmed — and you always get to play a full preview before you pay. Here is exactly when you get your money back.`}
      shortVersion={[
        <>Money debited but payment shows as failed? Do not pay again — your gift delivers or your bank refunds it.</>,
        <>We issue full refunds for duplicate payments and payments where no gift was created.</>,
        <>Because you preview the full gift first and it is delivered instantly, we cannot refund change of mind.</>,
        <>Please reach out within 48 hours of purchase. Approved refunds take 5–7 working days.</>,
      ]}
      toc={TOC}
      contactTitle="Need help with a payment?"
      contactNote="Send us your UPI reference number or payment ID along with the email or phone number used at checkout — we'll check it right away."
    >
      <LegalSection id="pending-payment" number={1} title="Money debited, but the payment shows as failed" tint="mint">
        <p>
          Sometimes a bank or UPI app deducts the amount while the checkout screen still shows &ldquo;failed&rdquo; or
          &ldquo;pending.&rdquo; Your bank can take up to <strong className="text-ink">3 days</strong> to confirm the
          transaction.
        </p>
        <p>
          If it confirms, your gift is created and delivered automatically. If it does not confirm, the amount is
          reversed back to your account automatically by your bank.
        </p>
        <p className="rounded-2xl border-2 border-ink bg-sun-soft px-4 py-3 font-semibold text-ink">
          Please do not pay a second time right away. If you&apos;re unsure, send us the UPI reference from your bank
          app and we will verify the status for you.
        </p>
      </LegalSection>

      <LegalSection id="full-refund" number={2} title="When you get a full refund" tint="mint">
        <p>We gladly issue a <strong className="text-ink">100% refund</strong> if:</p>
        <LegalList
          items={[
            "Your payment succeeded, and no gift link was created or delivered.",
            "You were accidentally charged twice for the exact same gift.",
            "Your gift fails to open or work because of a technical fault on our side that we cannot fix.",
          ]}
        />
      </LegalSection>

      <LegalSection id="no-refund" number={3} title="When we cannot refund" tint="mint">
        <p>
          Because you get to build and play through a complete preview before paying, and the live gift link is made
          instantly once payment clears, we cannot offer refunds for:
        </p>
        <LegalList
          items={[
            "Change of mind after your gift has been created and delivered.",
            "Mistakes you entered before checkout — such as a misspelled name, wrong photo, or typo in your letter.",
            "Personal or recipient-related situations (for example, if the recipient did not open it or reacted differently than hoped).",
            "Slow loading or interruptions caused by your own device, browser, or internet connection.",
            "Personal preference about the finished look or content after previewing and approving it at checkout.",
          ]}
        />
        <p>
          Spotted a small mistake right after paying? Message us quickly anyway — while refunds aren&apos;t guaranteed,
          we&apos;ll always see what we can do to help.
        </p>
      </LegalSection>

      <LegalSection id="cancelling" number={4} title="Cancelling an order" tint="mint">
        <p>
          Before you pay, simply close the checkout page — <strong className="text-ink">nothing is charged</strong> and
          your draft stays only in your browser.
        </p>
        <p>
          Once payment is confirmed, your digital gift is generated right away, so the order cannot be cancelled after
          that point. If money was deducted and no gift was generated, you qualify for a full refund under Section 2.
        </p>
      </LegalSection>

      <LegalSection id="how-to-ask" number={5} title="How to request a refund" tint="mint">
        <p>
          Email{" "}
          <a
            href={`mailto:${LEGAL.email}`}
            className="font-bold text-ink underline decoration-pink decoration-2 underline-offset-4 hover:text-pink"
          >
            {LEGAL.email}
          </a>{" "}
          (or message us on WhatsApp if listed below) with:
        </p>
        <LegalList
          items={[
            "Your UPI reference number or payment gateway transaction ID.",
            "The phone number or email you entered at checkout.",
            "A short note explaining what happened (and your gift link, if one was created).",
          ]}
        />
        <p>
          Please reach out within <strong className="text-ink">48 hours of purchase</strong>. If you were charged and no
          gift was ever created, there is no time limit — contact us anytime.
        </p>
      </LegalSection>

      <LegalSection id="timeline" number={6} title="How long a refund takes" tint="mint">
        <p>
          Once a refund is approved, we initiate it back to the <strong className="text-ink">original payment method</strong>{" "}
          you used. Depending on your bank or UPI provider, it usually shows up in your account within{" "}
          <strong className="text-ink">5 to 7 working days</strong>.
        </p>
        <p>
          For related rules, read our <PolicyLink href="/terms">Terms of Service</PolicyLink> and{" "}
          <PolicyLink href="/privacy">Privacy Policy</PolicyLink>.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
