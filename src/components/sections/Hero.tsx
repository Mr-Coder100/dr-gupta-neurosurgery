import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { doctor, hero } from "@/content/site";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy-deep text-ivory"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 20% 20%, rgba(93,130,160,0.28), transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(176,141,87,0.12), transparent 45%)",
        }}
      />
      <Container className="relative grid min-h-[calc(100vh-4.5rem)] items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
        <div className="animate-fade-up">
          <p className="text-[0.7rem] uppercase tracking-[0.32em] text-gold">
            {doctor.city}, {doctor.state}
          </p>
          <h1
            id="hero-heading"
            className="font-display mt-6 text-[2.35rem] leading-[1.12] sm:text-5xl lg:text-[3.4rem]"
          >
            {hero.headlineLine1}
            <span className="mt-1 block italic text-ivory/90">{hero.headlineLine2}</span>
          </h1>
          <div className="mt-8 max-w-md border-l border-gold/50 pl-5">
            <p className="font-display text-2xl text-ivory">{hero.subheadingName}</p>
            <p className="mt-1 text-sm tracking-wide text-ivory/70">{hero.subheadingTitle}</p>
            <p className="text-sm text-ivory/70">{hero.subheadingLocation}</p>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2">
            {hero.stats.map((stat) => (
              <li
                key={stat.label}
                className="border border-ivory/15 bg-white/5 px-3.5 py-2 text-[0.68rem] uppercase tracking-[0.14em] text-ivory/85"
              >
                {stat.label}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#appointment" variant="gold">
              {hero.primaryCta}
            </Button>
            <Button href="#contact" variant="ghost">
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-3 border border-gold/25" aria-hidden="true" />
          <figure className="relative aspect-[4/5] overflow-hidden bg-navy-mid">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(160deg, #143152 0%, #0b1f3a 45%, #071525 100%)",
              }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-6xl tracking-[0.2em] text-ivory/25">
                {doctor.initials}
              </span>
              <figcaption className="mt-6 max-w-[14rem] text-[0.7rem] uppercase tracking-[0.18em] text-ivory/55">
                {doctor.photoCaption}
              </figcaption>
            </div>
            <span className="sr-only">{doctor.photoAlt}</span>
          </figure>
          <p className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-ivory/50">
            {doctor.name}
          </p>
        </div>
      </Container>
    </section>
  );
}
