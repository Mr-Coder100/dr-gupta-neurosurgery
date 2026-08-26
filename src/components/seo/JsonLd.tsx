import { contact, doctor, locations, seo } from "@/content/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    medicalSpecialty: "Neurosurgery",
    jobTitle: doctor.title,
    address: {
      "@type": "PostalAddress",
      addressLocality: doctor.city,
      addressRegion: doctor.state,
      addressCountry: "IN",
      streetAddress: locations[0].address,
    },
    telephone: contact.phone,
    email: contact.email,
    url: seo.siteUrl,
    description: seo.description,
    areaServed: {
      "@type": "City",
      name: doctor.city,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
