import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { doctor, emergencyNotice } from "@/content/site";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: `Medical disclaimer for the demonstration website of ${doctor.name}.`,
};

export default function DisclaimerPage() {
  return (
    <main id="main" className="bg-paper py-20">
      <Container className="max-w-3xl">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-accent">Legal</p>
        <h1 className="font-display mt-3 text-4xl text-navy">Medical Disclaimer</h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted">
          <p>{emergencyNotice}</p>
          <p>
            Content on this website is for general information and demonstration purposes. It is not a substitute for
            professional medical advice, diagnosis or treatment. Treatment suitability depends on individual clinical
            evaluation.
          </p>
          <p>
            Qualifications, hospital affiliations, procedures, research interests and contact details require
            confirmation by {doctor.name} before this site is used publicly.
          </p>
          <p>No surgical volumes, success rates, awards or patient testimonials have been fabricated for this demo.</p>
        </div>
      </Container>
    </main>
  );
}
