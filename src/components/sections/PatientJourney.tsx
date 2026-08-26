import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { patientJourney } from "@/content/site";

export function PatientJourney() {
  return (
    <section id="patient-journey" className="bg-navy-deep py-20 text-ivory sm:py-28" aria-labelledby="journey-heading">
      <Container>
        <SectionHeading light title={patientJourney.title} />
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {patientJourney.steps.map((step) => (
            <li key={step.number} className="border-t border-gold/40 pt-6">
              <p className="font-display text-3xl text-gold">{step.number}</p>
              <h3 className="mt-4 font-display text-xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/65">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-sm text-ivory/55">{patientJourney.disclaimer}</p>
      </Container>
    </section>
  );
}
