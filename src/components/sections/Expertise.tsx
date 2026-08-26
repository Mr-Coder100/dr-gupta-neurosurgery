import { Container } from "@/components/ui/Container";
import { LineIcon, expertiseIcons } from "@/components/ui/LineIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { expertise, verificationNotes } from "@/content/site";

export function Expertise() {
  return (
    <section id="expertise" className="bg-ivory py-20 sm:py-28" aria-labelledby="expertise-heading">
      <Container>
        <SectionHeading title={expertise.title} description={expertise.intro} />
        <VerifyNote>{verificationNotes.expertise}</VerifyNote>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.items.map((item, index) => (
            <article
              key={item.id}
              className="group flex h-full flex-col border border-line bg-paper p-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(11,31,58,0.45)]"
            >
              <span className="text-navy">
                <LineIcon name={expertiseIcons[index]} />
              </span>
              <h3 className="font-display mt-5 text-xl text-navy">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
              <a
                href="#conditions"
                className="mt-6 text-[0.68rem] uppercase tracking-[0.18em] text-accent transition-colors group-hover:text-navy"
              >
                Learn More
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
