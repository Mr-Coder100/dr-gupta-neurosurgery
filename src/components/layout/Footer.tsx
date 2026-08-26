import { contact, demo, doctor, footerLinks, legal, social } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-ivory">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-2xl leading-tight">{doctor.name}</p>
          <p className="mt-2 text-sm text-ivory/65">{doctor.title}</p>
          <p className="mt-1 text-sm text-ivory/65">{doctor.city}</p>
        </div>

        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.22em] text-gold">Quick Links</p>
          <ul className="mt-4 space-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.22em] text-gold">Legal</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/75">
            <li>
              <a href="/privacy" className="hover:text-ivory">
                {legal.privacy}
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:text-ivory">
                {legal.terms}
              </a>
            </li>
            <li>
              <a href="/disclaimer" className="hover:text-ivory">
                {legal.disclaimer}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.22em] text-gold">Social</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/75">
            <li>Facebook – {social.facebook}</li>
            <li>Instagram – {social.instagram}</li>
            <li>LinkedIn – {social.linkedin}</li>
          </ul>
          <p className="mt-6 text-xs text-ivory/45">
            Phone {contact.phone} · Email {contact.email}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-ivory/45 sm:px-8 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {doctor.name}. All rights reserved.
          </p>
          <p>{demo.footer}</p>
        </div>
      </div>
    </footer>
  );
}
