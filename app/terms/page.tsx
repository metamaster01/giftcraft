import type { Metadata } from "next";
import { LegalList, LegalSection, LegalShell, PolicyLink, type LegalTocItem } from "@/components/legal/LegalShell";
import { BRAND, LEGAL, PLANS } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Service — ${BRAND.name}`,
  description: `The plain-English terms that apply when you build, pay for, and share a personalized digital gift on ${BRAND.name}.`,
};

const TOC: LegalTocItem[] = [
  { id: "what-we-sell", label: "What we sell" },
  { id: "who-can-buy", label: "Who can buy" },
  { id: "price-and-payment", label: "Price and payment" },
  { id: "link-lifetime", label: "How long your link works" },
  { id: "one-payment", label: "One payment, one gift" },
  { id: "your-content", label: "Your content & rules" },
  { id: "refunds", label: "Refunds & cancellations" },
  { id: "ip", label: "Intellectual property" },
  { id: "liability", label: "Limitation of liability" },
  { id: "suspension", label: "Access & takedowns" },
  { id: "changes", label: "Changes to these terms" },
  { id: "governing-law", label: "Problems & governing law" },
];

export default function TermsPage() {
  const classic = PLANS[0];
  const premium = PLANS[1];

  return (
    <LegalShell
      active="terms"
      tint="pink"
      eyebrow="Legal"
      titleHighlight="Terms"
      titleAfter=" of Service"
      intro={`${BRAND.name} lets you build personalized interactive digital gifts and share them as a private link. Here are the rules of the road, written so anyone can read them.`}
      shortVersion={[
        <>
          Each gift is a digital product delivered as a private link: ₹{classic.price} ({classic.name}) or ₹
          {premium.price} ({premium.name}).
        </>,
        <>You can preview your entire gift before you pay.</>,
        <>Your gift link stays live for {LEGAL.linkDays} days from when it is published.</>,
        <>One payment makes one gift. Only upload photos, words, and voice notes you have permission to use.</>,
        <>If something goes wrong, reach out to us first. Indian law applies.</>,
      ]}
      toc={TOC}
      contactNote={`By using ${BRAND.name} or paying for a gift, you agree to these terms. If anything here is unclear, message us before you buy — we're happy to explain.`}
    >
      <LegalSection id="what-we-sell" number={1} title="What we sell" tint="pink">
        <p>
          {BRAND.name} (operated by <strong className="text-ink">{LEGAL.legalName}</strong>, {LEGAL.address}) offers
          personalized, interactive digital gifts — such as birthday surprises, proposals, apologies, anniversaries,
          photo puzzles, and more. Every gift is delivered digitally as a private link that opens in any modern browser.
        </p>
        <p>
          No physical products are shipped. You do not need to create an account or install an app to make or open a
          gift.
        </p>
      </LegalSection>

      <LegalSection id="who-can-buy" number={2} title="Who can buy" tint="pink">
        <p>
          You must be <strong className="text-ink">18 years or older</strong> to purchase a gift on {BRAND.name}. If you
          are making a gift for someone under 18 (such as a child&apos;s birthday), you confirm that you are their
          parent or legal guardian, or that you have their parent or guardian&apos;s permission to include their name,
          age, and photos.
        </p>
      </LegalSection>

      <LegalSection id="price-and-payment" number={3} title="Price and payment" tint="pink">
        <p>
          Current plans are <strong className="text-ink">₹{classic.price} for {classic.name}</strong> and{" "}
          <strong className="text-ink">₹{premium.price} for {premium.name}</strong>. The exact price is always shown
          before you pay, and you can build and play through a full preview of your gift before paying a rupee.
        </p>
        <p>
          Payments are accepted via UPI, cards, and netbanking through a secure third-party payment gateway. We never
          see or store your UPI PIN, card number, CVV, or bank credentials. A future price change never applies to a
          gift you have already paid for.
        </p>
      </LegalSection>

      <LegalSection id="link-lifetime" number={4} title="How long your link works" tint="pink">
        <p>
          Your published gift link stays live for <strong className="text-ink">{LEGAL.linkDays} days</strong> from the
          date it is created. After {LEGAL.linkDays} days, the link expires and the gift content is automatically
          scheduled for deletion, as described in our <PolicyLink href="/privacy">Privacy Policy</PolicyLink>.
        </p>
      </LegalSection>

      <LegalSection id="one-payment" number={5} title="One payment, one gift" tint="pink">
        <p>
          Each confirmed payment creates one published gift. Because your gift is built and shown to you as a full
          preview before checkout, please double-check names, photos, messages, and spelling before paying. Creating a
          new or edited version after publishing counts as a new gift.
        </p>
        <p>
          If you are unsure whether a payment went through, <strong className="text-ink">do not pay again</strong>.
          Contact us with your UPI or payment reference so we can check its status for you.
        </p>
      </LegalSection>

      <LegalSection id="your-content" number={6} title="Your content and responsibilities" tint="pink">
        <p>
          The words, photos, captions, and voice notes you add remain yours. You give us a limited licence to store,
          process, and display them solely to build, preview, and deliver your gift.
        </p>
        <p>By using {BRAND.name}, you agree that:</p>
        <LegalList
          items={[
            "You will provide accurate contact details at checkout so we can deliver your link and receipt.",
            "You own, or have permission to use, all photos, names, text, and audio you upload.",
            "You will not upload illegal, abusive, harassing, hateful, sexually explicit, defamatory, or infringing content.",
            "You will not misuse, reverse-engineer, scrape, or attempt to disrupt the platform or its payment flow.",
          ]}
        />
        <p>
          Anyone who spots a gift that breaks these rules — or contains their personal photo without permission — can
          report it by contacting us with the link.
        </p>
      </LegalSection>

      <LegalSection id="refunds" number={7} title="Refunds and cancellations" tint="pink">
        <p>
          Because each gift is custom-generated and delivered instantly after payment, refunds are limited to specific
          cases such as duplicate charges or a paid gift that failed to generate. Read the full details on our{" "}
          <PolicyLink href="/refunds">Refund &amp; Cancellation Policy</PolicyLink>.
        </p>
      </LegalSection>

      <LegalSection id="ip" number={8} title="Intellectual property" tint="pink">
        <p>
          All platform branding, templates, illustrations, animations, interactive games, sound effects, code, and copy
          belong to <strong className="text-ink">{LEGAL.legalName}</strong> (or are used under licence) unless stated
          otherwise. You may share the link to your finished gift, but you may not copy, resell, or redistribute our
          templates or source code.
        </p>
      </LegalSection>

      <LegalSection id="liability" number={9} title="Limitation of liability" tint="pink">
        <p>To the extent permitted by law, we are not responsible for:</p>
        <LegalList
          items={[
            "Content, photos, or messages uploaded by users.",
            "How a recipient reacts to a gift, or any personal or relationship outcome.",
            "Delays or outages caused by banks, UPI apps, payment gateways, email/messaging providers, or your internet connection.",
          ]}
        />
        <p>
          Where allowed by law, our total liability for any gift is limited to the amount you paid for that gift.
          Nothing in these terms limits your statutory rights under the{" "}
          <strong className="text-ink">Consumer Protection Act, 2019</strong>.
        </p>
      </LegalSection>

      <LegalSection id="suspension" number={10} title="Access and takedowns" tint="pink">
        <p>
          We may remove a gift link or restrict access to the service if we reasonably believe it violates these terms,
          harms someone, creates a legal or security risk, or contains someone&apos;s personal image without consent.
        </p>
      </LegalSection>

      <LegalSection id="changes" number={11} title="Changes to these terms" tint="pink">
        <p>
          We may update these terms as {BRAND.name} grows and adds new templates or features. The updated date at the
          top of this page will always reflect the latest version. Changes never retroactively apply to a gift you have
          already paid for.
        </p>
      </LegalSection>

      <LegalSection id="governing-law" number={12} title="Problems and governing law" tint="pink">
        <p>
          If something goes wrong, please email or message us first — most issues are solved quickly once we have your
          payment reference or gift link. You can also contact our Grievance Officer listed in our{" "}
          <PolicyLink href="/privacy#contact">Privacy Policy</PolicyLink>, or call the{" "}
          <strong className="text-ink">National Consumer Helpline on 1915</strong>.
        </p>
        <p>These terms are governed by the laws of India.</p>
      </LegalSection>
    </LegalShell>
  );
}
