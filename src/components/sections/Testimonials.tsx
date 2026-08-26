import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/site";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-paper py-20 sm:py-28" aria-labelledby="testimonials-heading">
      <Container>
        <SectionHeading title={testimonials.title} description={testimonials.intro} />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.items.map((quote, index) => (
            <blockquote
              key={index}
              className="flex min-h-[220px] flex-col justify-between border border-line bg-ivory p-8"
            >
              <p className="font-display text-3xl leading-none text-gold/50">“</p>
              <p className="mt-4 text-sm italic leading-relaxed text-muted">{quote}</p>
              <footer className="mt-8 text-[0.65rem] uppercase tracking-[0.16em] text-accent">
                Awaiting doctor’s approval
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
}
