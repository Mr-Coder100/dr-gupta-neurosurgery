import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { awards } from "@/content/site";

export function Awards() {
  return (
    <section id="awards" className="bg-ivory py-20 sm:py-28" aria-labelledby="awards-heading">
      <Container>
        <SectionHeading
          title={awards.title}
          description="This section is structured for future content. No awards, memberships or publications have been invented for this demonstration."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {awards.items.map((item) => (
            <article key={item.id} className="relative overflow-hidden border border-line bg-paper p-8">
              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-accent">{item.label}</p>
              <p className="font-display mt-4 text-4xl text-navy/20">{item.value}</p>
              <p className="mt-3 text-sm text-muted">{awards.placeholderNote}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
