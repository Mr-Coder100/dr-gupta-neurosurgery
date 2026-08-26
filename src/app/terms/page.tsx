import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { doctor } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for the demonstration website of ${doctor.name}.`,
};

export default function TermsPage() {
  return (
    <main id="main" className="bg-paper py-20">
      <Container className="max-w-3xl">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-accent">Legal</p>
        <h1 className="font-display mt-3 text-4xl text-navy">Terms of Use</h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted">
          <p>
            This website is a demonstration prepared for {doctor.name}. Content marked XX, or noted as pending
            verification, is placeholder material and must not be treated as confirmed professional information.
          </p>
          <p>
            Information on conditions and procedures is general and educational. It is not medical advice and does not
            create a doctor–patient relationship.
          </p>
          <p>
            You should not rely on this site for emergency care. For emergencies, contact the nearest emergency
            department or emergency medical service.
          </p>
        </div>
      </Container>
    </main>
  );
}
