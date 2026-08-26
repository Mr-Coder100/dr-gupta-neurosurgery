"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { conditions } from "@/content/site";

export function Conditions() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return conditions.groups
      .filter((group) => active === "all" || group.id === active)
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.toLowerCase().includes(q)),
      }))
      .filter((group) => group.items.length > 0);
  }, [query, active]);

  return (
    <section id="conditions" className="bg-paper py-20 sm:py-28" aria-labelledby="conditions-heading">
      <Container>
        <SectionHeading
          title={conditions.title}
          description="A structured overview of conditions commonly discussed in neurosurgical consultation. Listing a condition does not imply that every case requires surgery."
        />

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="sr-only" htmlFor="condition-search">
            {conditions.searchPlaceholder}
          </label>
          <input
            id="condition-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={conditions.searchPlaceholder}
            className="w-full max-w-md border border-line bg-white px-4 py-3 text-sm outline-none ring-navy/20 focus:ring-2"
          />
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Condition categories">
            <FilterChip label="All" selected={active === "all"} onClick={() => setActive("all")} />
            {conditions.groups.map((group) => (
              <FilterChip
                key={group.id}
                label={group.name.split(" ")[0]}
                selected={active === group.id}
                onClick={() => setActive(group.id)}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 space-y-10">
          {filtered.map((group) => (
            <div key={group.id}>
              <h3 className="font-display text-2xl text-navy">{group.name}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <li key={item} className="border border-line bg-ivory px-4 py-3 text-sm text-charcoal">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {filtered.length === 0 ? (
            <p className="text-sm text-muted">No matching conditions. Try a different search.</p>
          ) : null}
        </div>

        <p className="mt-10 border-l-2 border-gold pl-4 text-sm text-muted">{conditions.disclaimer}</p>
      </Container>
    </section>
  );
}

function FilterChip({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        selected
          ? "border border-navy bg-navy px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-ivory"
          : "border border-line bg-white px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-muted hover:border-navy/40"
      }
    >
      {label}
    </button>
  );
}
