import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { education } from "@/content/site";

export function Education() {
  return (
    <section id="education" className="bg-paper py-20 sm:py-28" aria-labelledby="education-heading">
      <Container>
        <SectionHeading title={education.title} />
        <VerifyNote>{education.note}</VerifyNote>
        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {education.items.map((item) => (
            <li key={item.id} className="border border-line bg-ivory p-7">
              <p className="text-[0.7rem] uppercase tracking-[0.22em] text-gold">{item.year}</p>
              <h3 className="font-display mt-4 text-2xl text-navy">{item.degree}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.institution}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-6 border border-line bg-white p-7 sm:grid-cols-3">
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.18em] text-accent">Medical Registration</p>
            <p className="mt-2 font-display text-xl text-navy">{education.registration.body}</p>
            <p className="mt-1 text-sm text-muted">Registration No: {education.registration.number}</p>
          </div>
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.18em] text-accent">Additional Fellowships</p>
            <p className="mt-2 text-sm text-muted">{education.additionalFellowships}</p>
          </div>
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.18em] text-accent">Additional Certifications</p>
            <p className="mt-2 text-sm text-muted">{education.additionalCertifications}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
