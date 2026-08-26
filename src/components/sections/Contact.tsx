import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contact, doctor, isPlaceholder } from "@/content/site";

export function Contact() {
  const telHref = isPlaceholder(contact.phone) ? "#appointment" : `tel:${contact.phone}`;
  const mailHref = isPlaceholder(contact.email) ? "#appointment" : `mailto:${contact.email}`;
  const waHref = isPlaceholder(contact.whatsapp)
    ? "#appointment"
    : `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`;
  const mapsHref = isPlaceholder(contact.googleMaps) ? "#locations" : contact.googleMaps;

  return (
    <section id="contact" className="bg-paper py-20 sm:py-28" aria-labelledby="contact-heading">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <SectionHeading title="Contact" />
          <p className="font-display mt-8 text-3xl text-navy">{doctor.name}</p>
          <p className="mt-2 text-muted">{doctor.title}</p>
          <p className="text-muted">{doctor.city}</p>
          <dl className="mt-8 space-y-4 text-sm">
            <Row label="Phone" value={contact.phone} />
            <Row label="Email" value={contact.email} />
            <Row label="WhatsApp" value={contact.whatsapp} />
            <Row label="Clinic Address" value={contact.clinicAddress} />
            <Row label="Consultation Hours" value={contact.consultationHours} />
            <Row label="Google Maps" value={contact.googleMaps} />
          </dl>
        </div>
        <div className="flex flex-col justify-end gap-3 bg-navy p-8 text-ivory sm:p-10">
          <p className="font-display text-2xl">Reach the clinic</p>
          <p className="text-sm text-ivory/65">
            Contact channels marked XX will be linked once confirmed. Buttons currently open the relevant section of this
            demonstration site.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Button href={telHref} variant="gold">
              Call
            </Button>
            <Button href={waHref} variant="ghost">
              WhatsApp
            </Button>
            <Button href={mapsHref} variant="ghost">
              Get Directions
            </Button>
            <Button href="#appointment" variant="ghost">
              Book Appointment
            </Button>
          </div>
          <a href={mailHref} className="mt-4 text-xs uppercase tracking-[0.16em] text-ivory/50">
            Email {contact.email}
          </a>
        </div>
      </Container>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[9rem_1fr] gap-3 border-b border-line pb-3">
      <dt className="text-[0.65rem] uppercase tracking-[0.16em] text-accent">{label}</dt>
      <dd className="text-charcoal">{value}</dd>
    </div>
  );
}
