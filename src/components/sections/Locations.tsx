import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { locations, verificationNotes } from "@/content/site";

export function Locations() {
  return (
    <section id="locations" className="bg-ivory py-20 sm:py-28" aria-labelledby="locations-heading">
      <Container>
        <SectionHeading
          title="Clinic / Hospital Locations"
          description="Consulting locations listed for this demonstration. Confirm current affiliations before publication."
        />
        <VerifyNote>{verificationNotes.locations}</VerifyNote>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {locations.map((location) => (
            <article key={location.id} className="border border-line bg-paper p-8">
              <p className="text-[0.65rem] uppercase tracking-[0.2em] text-gold">Consulting location</p>
              <h3 className="font-display mt-3 text-2xl text-navy">{location.name}</h3>
              <p className="mt-1 text-sm text-muted">{location.city}</p>
              <dl className="mt-6 space-y-3 text-sm">
                <div>
                  <dt className="uppercase tracking-[0.14em] text-[0.62rem] text-accent">Address</dt>
                  <dd className="mt-1 text-charcoal">{location.address}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.14em] text-[0.62rem] text-accent">Phone</dt>
                  <dd className="mt-1 text-charcoal">{location.phone}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.14em] text-[0.62rem] text-accent">Consultation Timings</dt>
                  <dd className="mt-1 text-charcoal">{location.timings}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
