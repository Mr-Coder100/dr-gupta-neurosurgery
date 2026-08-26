"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { appointment } from "@/content/site";

export function Appointment() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="appointment" className="bg-paper py-20 sm:py-28" aria-labelledby="appointment-heading">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading title={appointment.title} description={appointment.intro} />
          <p className="mt-8 max-w-md text-sm leading-relaxed text-muted">
            Demo only — no data is stored or sent. Replace this form with a live booking workflow when the site is
            published.
          </p>
        </div>

        {submitted ? (
          <div className="border border-line bg-ivory p-10" role="status">
            <p className="font-display text-2xl text-navy">{appointment.successTitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{appointment.successBody}</p>
            <button
              type="button"
              className="mt-8 text-[0.68rem] uppercase tracking-[0.18em] text-accent"
              onClick={() => setSubmitted(false)}
            >
              Submit another demo request
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 bg-ivory p-6 sm:p-8">
            <Field label="Full Name" name="name" required />
            <Field label="Phone Number" name="phone" type="tel" required />
            <Field label="Email" name="email" type="email" required />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Preferred Date" name="date" type="date" />
              <Field label="Preferred Time" name="time" type="time" />
            </div>
            <label className="block text-xs uppercase tracking-[0.16em] text-muted">
              Reason for Consultation
              <textarea
                name="reason"
                rows={4}
                className="mt-2 w-full border border-line bg-white px-3 py-2.5 text-sm text-charcoal outline-none focus:ring-2 focus:ring-navy/20"
              />
            </label>
            <label className="block text-xs uppercase tracking-[0.16em] text-muted">
              Upload Previous Report (optional)
              <input
                type="file"
                name="report"
                accept=".pdf,image/*"
                className="mt-2 w-full text-sm file:mr-3 file:border file:border-line file:bg-white file:px-3 file:py-2 file:text-xs file:uppercase file:tracking-[0.12em]"
              />
            </label>
            <Button type="submit" className="mt-2">
              {appointment.cta}
            </Button>
          </form>
        )}
      </Container>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-xs uppercase tracking-[0.16em] text-muted">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full border border-line bg-white px-3 py-2.5 text-sm text-charcoal outline-none focus:ring-2 focus:ring-navy/20"
      />
    </label>
  );
}
