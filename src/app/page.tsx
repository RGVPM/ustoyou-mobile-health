import { PageShell } from "@/components/PageShell";
import { TrustRow } from "@/components/TrustRow";

// Placeholder — replaced with the full 13-section home page in Step 3.
export default function Home() {
  return (
    <PageShell>
      <section className="container-page py-24">
        <h1 className="t-display">Us To You Mobile Health</h1>
        <p className="t-lead mt-4">Scaffold in progress — design system online.</p>
        <div className="mt-10">
          <TrustRow />
        </div>
      </section>
    </PageShell>
  );
}
