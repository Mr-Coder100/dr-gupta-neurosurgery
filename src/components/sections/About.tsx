import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/content/site";

export function About() {
  return (
    <section id="about" className="bg-paper py-20 sm:py-28" aria-labelledby="about-heading">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeading
          as="h2"
          id="about-heading"
          eyebrow="The Consultant"
          title={about.title}
        />
        <div>
          {about.biography.map((para) => (
            <p key={para} className="mb-5 text-[1.05rem] leading-relaxed text-charcoal/90">
              {para}
            </p>
          ))}
          <div className="mt-10 border-t border-line pt-10">
            <h3 className="font-display text-2xl text-navy">{about.philosophyTitle}</h3>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">{about.philosophy}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
