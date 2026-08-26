import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { isPlaceholder, procedures } from "@/content/site";

export function Procedures() {
  return (
    <section id="procedures" className="bg-navy text-ivory py-20 sm:py-28" aria-labelledby="procedures-heading">
      <Container>
        <SectionHeading light title={procedures.title} description={procedures.intro} />
        <VerifyNote>
          <span className="text-ivory/55">{procedures.verificationLabel}</span>
        </VerifyNote>
        <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2">
          {procedures.items.map((item) => (
            <article key={item.id} className="bg-navy p-7 transition-colors duration-200 hover:bg-navy-mid">
              <h3 className="font-display text-2xl text-ivory">
                {isPlaceholder(item.title) ? (
                  <span className="text-ivory/50">XX · To be updated</span>
                ) : (
                  item.title
                )}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/70">{item.description}</p>
              <a href="#appointment" className="mt-6 inline-block text-[0.68rem] uppercase tracking-[0.18em] text-gold">
                Learn More
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
