import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { LegalContent, type LegalSection } from "@/components/legal-content";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Digital Product Design Agencies collects, uses, stores, and shares personal data, written in plain language for buyers, agencies, and legal teams.",
  alternates: { canonical: "/privacy" },
};

const sections: LegalSection[] = [
  {
    heading: "What we collect",
    body: [
      "We collect only what we need to run a directory and route project briefs. That falls into three groups: account data, brief data, and usage data.",
    ],
    list: [
      "Account data: name, work email, company, role, and authentication metadata.",
      "Brief data: the project details you submit, including scope, budget range, and timeline.",
      "Usage data: pages viewed, filters applied, and shortlists created, tied to your account.",
      "Agency data: business information, case studies, and client references supplied by agencies during verification.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "Buyer data is used to operate your account, match briefs to agencies, and improve ranking accuracy. Agency data is used to verify listings and publish profiles.",
      "We do not sell personal data. We do not share buyer contact details with agencies until you approve a shortlist, and we do not enrich your record with third-party data brokers.",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "Personal data reaches three categories of recipient, and no others.",
    ],
    list: [
      "Agencies you explicitly approve on a shortlist, and only the fields needed to respond.",
      "Infrastructure processors (hosting, email delivery, analytics) bound by data processing agreements.",
      "Authorities, where a valid legal order compels disclosure. We notify you unless prohibited.",
    ],
  },
  {
    heading: "Retention",
    body: [
      "Account data is retained while your account is active and for 12 months afterwards. Brief data is retained for 24 months so we can measure outcome accuracy, then deleted or irreversibly anonymised.",
      "Verification evidence supplied by agencies is retained for the life of the listing plus 24 months, because ranking decisions must remain auditable.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "Wherever you are located, we apply the same baseline: access, correction, export, deletion, and objection to processing. Requests are answered within 30 days.",
      `To exercise any right, email ${siteConfig.email} from the address on the account. We may ask one verification question before acting on a deletion request.`,
    ],
  },
  {
    heading: "Security",
    body: [
      "Data is encrypted in transit and at rest. Access to production data is limited to named staff, logged, and reviewed quarterly. We run annual third-party penetration tests and publish the summary on request.",
    ],
  },
  {
    heading: "International transfers",
    body: [
      "Our infrastructure is hosted in the EU and the United States. Transfers out of the EEA and UK rely on Standard Contractual Clauses and the UK Addendum, with transfer impact assessments available to enterprise customers under NDA.",
    ],
  },
  {
    heading: "Changes and contact",
    body: [
      "Material changes are announced by email to account holders at least 14 days before they take effect, and the revision date at the top of this page always reflects the current version.",
      `Questions, complaints, or data requests: ${siteConfig.email}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy policy"
        description="What we collect, why we collect it, who sees it, and how long we keep it."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]}
      />
      <LegalContent sections={sections} updated="1 August 2026" />
    </>
  );
}
