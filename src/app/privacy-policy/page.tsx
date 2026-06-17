import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, NAP } from "@/data/site";
import { breadcrumbNode, graph } from "@/lib/jsonld";

const url = `${SITE_URL}/privacy-policy`;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy practices for ${NAP.name}.`,
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicy() {
  const jsonLd = graph(
    breadcrumbNode(url, [
      { name: "Home", url: SITE_URL },
      { name: "Privacy Policy", url },
    ]),
  );
  return (
    <>
      <JsonLd data={jsonLd} />
      <LegalPage
        title="Privacy Policy"
        label="Privacy Policy"
        href="/privacy-policy"
        updated="June 17, 2026"
        intro={`${NAP.name} ("we," "us") respects your privacy. This policy explains what information we collect through this website and how we use it. As a healthcare provider, our handling of protected health information (PHI) is also governed by our Notice of Privacy Practices.`}
        sections={[
          {
            heading: "Information we collect",
            body: [
              "When you book an appointment, call us, or submit a form, we may collect your name, contact details, and the health concerns you describe so we can provide care.",
              "Our website may also collect standard technical data (such as pages visited) through analytics tools. TODO: list the specific analytics/marketing tools in use (e.g. Google Analytics 4, Meta Pixel).",
            ],
          },
          {
            heading: "How we use your information",
            body: [
              "We use your information to schedule and deliver care, communicate with you, coordinate with your other providers when authorized, and improve our services.",
              "We do not sell your personal information.",
            ],
          },
          {
            heading: "Protected health information (HIPAA)",
            body: [
              "TODO: link to or include the practice's HIPAA Notice of Privacy Practices, which governs how PHI is used and disclosed.",
            ],
          },
          {
            heading: "Contact",
            body: [
              `Questions about this policy? Call us at ${NAP.phoneDisplay}. TODO: add a privacy contact email and, if published, a mailing address.`,
            ],
          },
        ]}
      />
    </>
  );
}
