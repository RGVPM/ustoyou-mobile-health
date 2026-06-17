import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, NAP } from "@/data/site";
import { breadcrumbNode, graph } from "@/lib/jsonld";

const url = `${SITE_URL}/terms`;

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms governing use of the ${NAP.name} website.`,
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function Terms() {
  const jsonLd = graph(
    breadcrumbNode(url, [
      { name: "Home", url: SITE_URL },
      { name: "Terms", url },
    ]),
  );
  return (
    <>
      <JsonLd data={jsonLd} />
      <LegalPage
        title="Terms of Service"
        label="Terms"
        href="/terms"
        updated="June 17, 2026"
        intro={`These terms govern your use of the ${NAP.name} website. By using this site you agree to them. This website provides general information and a way to request appointments — it is not a substitute for professional medical advice.`}
        sections={[
          {
            heading: "Not medical advice / emergencies",
            body: [
              "Content on this website is for general information only and does not create a provider–patient relationship. For a medical emergency, call 911 or go to the nearest emergency room.",
            ],
          },
          {
            heading: "Appointments & booking",
            body: [
              "Requesting an appointment through this site does not guarantee availability. Appointments are confirmed by our team. Pricing shown is indicative and confirmed at the time of booking.",
            ],
          },
          {
            heading: "Use of the site",
            body: [
              "You agree not to misuse the site or attempt to disrupt it. Content and branding are owned by us or our licensors.",
            ],
          },
          {
            heading: "Governing law & contact",
            body: [
              "TODO: specify governing law/jurisdiction (e.g. State of Texas) with the client's attorney.",
              `Questions about these terms? Call ${NAP.phoneDisplay}.`,
            ],
          },
        ]}
      />
    </>
  );
}
