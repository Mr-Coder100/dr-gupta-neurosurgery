import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { patientInfo } from "@/content/site";

export function PatientInfo() {
  return (
    <section id="patient-information" className="bg-ivory py-20 sm:py-28" aria-labelledby="patient-info-heading">
      <Container>
        <SectionHeading title={patientInfo.title} />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <article className="bg-paper p-8 sm:p-10">
            <h3 className="font-display text-2xl text-navy">{patientInfo.bringTitle}</h3>
            <ul className="mt-6 space-y-3">
              {patientInfo.bringItems.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-charcoal">
                  <span className="mt-2 h-px w-6 shrink-0 bg-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="bg-navy p-8 text-ivory sm:p-10">
            <h3 className="font-display text-2xl">{patientInfo.expectTitle}</h3>
            <p className="mt-4 text-sm text-ivory/70">{patientInfo.expectIntro}</p>
            <ul className="mt-6 space-y-3">
              {patientInfo.expectItems.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-ivory/90">
                  <span className="mt-2 h-px w-6 shrink-0 bg-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
