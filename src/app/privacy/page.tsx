import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/site";

/** Update when the policy text changes, and LEGAL_UPDATED in sitemap.ts with it. */
const PRIVACY_UPDATED = "2026-12-14";

const SUB = `What ${SITE.name} collects when you use this website, why, and what you can ask us to do with it.`;

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: SUB,
  path: "/privacy",
});

const SECTIONS: LegalSection[] = [
  {
    heading: "The short version",
    paragraphs: [
      `This website collects very little. We only receive personal information when you choose to send it to us, through the contact form or by email or phone. We use it to reply to you and to work with you. We do not sell it.`,
    ],
  },
  {
    heading: "What we collect",
    paragraphs: ["When you contact us through the form on this site, we receive what you type into it:"],
    list: [
      "Your name and email address",
      "The service you are interested in and your budget range, if you choose them",
      "Whatever you write in the project details",
    ],
  },
  {
    heading: "How the contact form works",
    paragraphs: [
      `The form sends your message to our team by email. It is not stored in a database on this website. Your IP address is checked briefly to limit repeated submissions and block spam; this website does not keep a record of it.`,
      "Please do not put passwords, payment card numbers or other sensitive information in the form.",
    ],
  },
  {
    heading: "How we use your information",
    paragraphs: ["We use what you send us to:"],
    list: [
      "Reply to your enquiry and prepare a quote",
      "Carry out and manage work you hire us for",
      "Keep ordinary business records, such as correspondence and invoices",
    ],
  },
  {
    heading: "Cookies and analytics",
    paragraphs: [
      "This website does not currently set advertising or analytics cookies. If we start using an analytics service, we will update this page to say which one and what it collects.",
    ],
  },
  {
    heading: "Who else handles your information",
    paragraphs: [
      "We do not sell or rent personal information. A small number of companies process it on our behalf so the website and our email work:",
    ],
    list: [
      "Our hosting provider, which serves this website and keeps standard server logs (such as IP address, browser type and pages requested) for security and reliability",
      "Our email provider, which delivers and stores the messages you send us",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "We keep enquiries for as long as we need them to reply and to continue the conversation. If you become a client, we keep project correspondence and records for as long as we work together and afterwards as needed for accounting and legal purposes.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      `You can ask us for a copy of the personal information we hold about you, ask us to correct it, or ask us to delete it. Write to ${SITE.email} and we will respond. Depending on where you live, the law may give you further rights; we will honour them.`,
    ],
  },
  {
    heading: "Children",
    paragraphs: [
      "This website is for businesses. It is not directed at children, and we do not knowingly collect personal information from anyone under 13.",
    ],
  },
  {
    heading: "Links to other websites",
    paragraphs: [
      "This website links to other sites, including our social media profiles and client projects. Their privacy practices are their own; this policy covers only this website.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "If we change how we handle personal information, we will update this page and the date at the top.",
    ],
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" sub={SUB} path="/privacy" updated={PRIVACY_UPDATED} sections={SECTIONS} />;
}
