import { Container } from "@/components/ui/Container";
import { credentials } from "@/content/site";

export function Credentials() {
  return (
    <section aria-label="Qualifications" className="bg-ivory">
      <Container className="grid gap-px bg-line py-0 sm:grid-cols-2 lg:grid-cols-4">
        {credentials.map((item) => (
          <a
            key={item.id}
            href="#about"
            className="group bg-ivory px-6 py-8 transition-colors duration-200 hover:bg-navy"
          >
            <p className="font-display text-xl text-navy group-hover:text-ivory">{item.title}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted group-hover:text-ivory/60">
              {item.subtitle}
            </p>
            <p className="mt-6 text-[0.65rem] uppercase tracking-[0.2em] text-gold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              View Profile
            </p>
          </a>
        ))}
      </Container>
    </section>
  );
}
