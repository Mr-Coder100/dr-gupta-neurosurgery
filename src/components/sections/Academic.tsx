import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { academic } from "@/content/site";

export function Academic() {
  return (
    <section id="academic" className="bg-paper py-20 sm:py-28" aria-labelledby="academic-heading">
      <Container>
        <SectionHeading title={academic.title} />
        <VerifyNote>{academic.note}</VerifyNote>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {academic.topics.map((topic) => (
            <li key={topic} className="font-display py-4 text-2xl text-navy sm:text-[1.65rem]">
              {topic}
            </li>
          ))}
        </ul>
        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="text-[0.65rem] uppercase tracking-[0.18em] text-accent">Research Publications</dt>
            <dd className="mt-2 text-sm text-muted">{academic.publications}</dd>
          </div>
          <div>
            <dt className="text-[0.65rem] uppercase tracking-[0.18em] text-accent">Conference Presentations</dt>
            <dd className="mt-2 text-sm text-muted">{academic.presentations}</dd>
          </div>
          <div>
            <dt className="text-[0.65rem] uppercase tracking-[0.18em] text-accent">Academic Affiliations</dt>
            <dd className="mt-2 text-sm text-muted">{academic.affiliations}</dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
