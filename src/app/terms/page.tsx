import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/site";

/** Update when the terms change, and LEGAL_UPDATED in sitemap.ts with it. */
const TERMS_UPDATED = "2026-12-14";

const SUB = `The terms that apply when you use the ${SITE.name} website.`;

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description: `The terms that apply when you use the ${SITE.name} website: acceptable use, who owns the content, links to other sites, liability and governing law.`,
  path: "/terms",
});

const SECTIONS: LegalSection[] = [
  {
    heading: "About these terms",
    paragraphs: [
      `These terms cover your use of this website, ${SITE.url.replace("https://", "")}, which is run by ${SITE.name}. By using the website you agree to them. If you do not agree, please do not use the website.`,
    ],
  },
  {
    heading: "Project work is covered separately",
    paragraphs: [
      `These terms are about the website only. When you hire ${SITE.name} for a project, the scope, price, timeline, ownership of the work and payment terms are set out in a written proposal or agreement between us. Where that agreement and these terms differ, the agreement applies.`,
    ],
  },
  {
    heading: "Information on this website",
    paragraphs: [
      "The articles, guides, case studies and price ranges on this website are general information. They are not professional advice for your specific situation, and they are not a quote or an offer. A quote is only binding once we have given it to you in writing.",
      "We work to keep the website accurate and current, but we do not promise that everything on it is complete, correct or up to date. Results described in case studies reflect those projects and are not a guarantee of results for yours.",
    ],
  },
  {
    heading: "Our content",
    paragraphs: [
      `The text, design, graphics, logos and code on this website belong to ${SITE.name} or to the people who licensed them to us. You may read, share links to and quote short passages from the website with credit. You may not copy substantial parts of it, republish it as your own, or use our name or logo in a way that suggests we endorse you, without our written permission.`,
    ],
  },
  {
    heading: "Acceptable use",
    paragraphs: ["When you use this website, you agree not to:"],
    list: [
      "Break the law or infringe anyone else's rights",
      "Send spam or misleading messages through the contact form",
      "Try to gain access to parts of the website or its systems that are not public",
      "Interfere with the website's operation, or overload it with automated requests",
    ],
  },
  {
    heading: "Links to other websites",
    paragraphs: [
      "This website links to sites we do not run. We are not responsible for their content or for how they handle your information.",
    ],
  },
  {
    heading: "No warranties",
    paragraphs: [
      "This website is provided as it is and as available. To the extent the law allows, we make no warranties about it, including that it will always be available, secure or free of errors.",
    ],
  },
  {
    heading: "Limit of liability",
    paragraphs: [
      `To the extent the law allows, ${SITE.name} is not liable for any indirect or consequential loss, or loss of profit, revenue or data, arising from your use of this website or reliance on its content. Nothing in these terms limits liability that cannot be limited by law.`,
    ],
  },
  {
    heading: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of the Commonwealth of Pennsylvania, United States. Any dispute about them will be handled by the state or federal courts located in Pennsylvania.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time. When we do, we will change the date at the top of this page. Using the website after a change means you accept the updated terms.",
    ],
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" sub={SUB} path="/terms" updated={TERMS_UPDATED} sections={SECTIONS} />;
}
