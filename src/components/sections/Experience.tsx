import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { doctor, experience, verificationNotes } from "@/content/site";

export function Experience() {
  return (
    <section id="experience" className="bg-ivory py-20 sm:py-28" aria-labelledby="experience-heading">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading title={experience.title} description={experience.intro} />
          <p className="font-display text-5xl text-navy/15 lg:text-6xl">
            {doctor.experienceYearsLabel}
            <span className="ml-2 text-lg tracking-[0.2em] text-muted uppercase">Years</span>
          </p>
        </div>
        <VerifyNote>{verificationNotes.experience}</VerifyNote>
        <ol className="mt-12 space-y-0">
          {experience.roles.map((role, index) => (
            <li key={role.id} className="grid gap-4 border-t border-line py-8 md:grid-cols-[8rem_1fr_auto]">
              <p className="text-[0.68rem] uppercase tracking-[0.16em] text-accent">{role.period}</p>
              <div>
                <h3 className="font-display text-2xl text-navy">{role.organisation}</h3>
                <p className="mt-1 text-sm text-charcoal">{role.role}</p>
              </div>
              <p className="self-start text-[0.65rem] uppercase tracking-[0.14em] text-gold">
                {role.statusNote}
              </p>
              <span className="sr-only">
                Step {index + 1} of {experience.roles.length}
              </span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
