import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { doctor } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for the demonstration website of ${doctor.name}.`,
};

export default function PrivacyPage() {
  return (
    <main id="main" className="bg-paper py-20">
      <Container className="max-w-3xl">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-accent">Legal</p>
        <h1 className="font-display mt-3 text-4xl text-navy">Privacy Policy</h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted">
          <p>
            This demonstration website is prepared to illustrate a professional online presence for {doctor.name}. It
            does not operate a live patient portal and does not intentionally collect personal health information.
          </p>
          <p>
            The appointment form is a front-end demonstration only. Submitted details are not stored on a server and are
            not used to create a clinical booking.
          </p>
          <p>
            If this site is published as a live service, this policy should be replaced with a complete privacy notice
            covering hosting, analytics, appointment systems and communication channels.
          </p>
          <p>
            To request an update to placeholder contact details, replace values in <code>src/content/site.ts</code>.
          </p>
        </div>
      </Container>
    </main>
  );
}
