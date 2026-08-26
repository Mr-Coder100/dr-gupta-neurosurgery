"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { doctor, nav } from "@/content/site";
import { cn } from "@/lib/cn";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-paper/95 backdrop-blur-md transition-shadow duration-300",
        scrolled ? "border-line shadow-[0_8px_30px_-20px_rgba(11,31,58,0.45)]" : "border-line/80",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a href="/#home" className="min-w-0" onClick={() => setOpen(false)}>
          <p className="font-display text-lg leading-none tracking-tight text-navy sm:text-xl">
            {doctor.name}
          </p>
          <p className="mt-1 text-[0.62rem] uppercase tracking-[0.22em] text-muted">{doctor.title}</p>
        </a>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-2 py-1.5 text-[0.68rem] uppercase tracking-[0.12em] text-charcoal/80 transition-colors hover:text-navy"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex">
            <Button href="/#appointment" className="px-4 py-2.5">
              Book an Appointment
            </Button>
          </span>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 text-navy xl:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={cn("h-px w-5 bg-current transition", open && "translate-y-[4px] rotate-45")} />
            <span className={cn("h-px w-5 bg-current transition", open && "opacity-0")} />
            <span className={cn("h-px w-5 bg-current transition", open && "-translate-y-[4px] -rotate-45")} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-line bg-paper xl:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 py-4 sm:px-8" aria-label="Mobile">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-b border-line py-3 text-sm tracking-wide text-navy"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/#appointment"
              className="mt-5 inline-flex items-center justify-center bg-navy px-6 py-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ivory"
              onClick={() => setOpen(false)}
            >
              Book an Appointment
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
