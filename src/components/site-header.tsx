"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { id: "aeo", label: "What AEO is" },
  { id: "services", label: "Services" },
  { id: "free-audit", label: "Free AEO audit" },
];

/** The section crossing a line 40% down the screen, or null in the hero. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target.id);
          else visible.delete(target.id);
        }
        setActive(LINKS.findLast(({ id }) => visible.has(id))?.id ?? null);
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    for (const { id } of LINKS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

export function SiteHeader() {
  const active = useActiveSection();
  return (
    <header className="sticky top-0 z-20 border-b border-ink bg-paper">
      <div className="shell flex h-18 items-center justify-between">
        <a href="#top" className="text-2xl font-bold tracking-[-0.045em]">
          Titan
        </a>
        <nav aria-label="Main" className="flex h-full items-center gap-8">
          {LINKS.slice(0, 2).map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="group relative hidden h-full items-center text-[0.9375rem] md:flex"
            >
              {label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-ink transition-transform duration-200 group-hover:scale-x-100 group-aria-[current]:scale-x-100 group-aria-[current]:bg-cite"
              />
            </a>
          ))}
          <a
            href="#free-audit"
            aria-current={active === "free-audit" ? "location" : undefined}
            className="border border-ink px-4 py-2.5 text-[0.9375rem] font-medium transition-colors hover:bg-ink hover:text-sheet aria-[current]:border-cite aria-[current]:bg-cite aria-[current]:text-sheet"
          >
            Free AEO audit
          </a>
        </nav>
      </div>
      {/* Small screens have no room for the links, so mark position on the rule. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 grid h-[3px] grid-cols-3 md:hidden"
      >
        {LINKS.map(({ id }) => (
          <span
            key={id}
            className={`origin-left bg-cite transition-transform duration-200 ${active === id ? "" : "scale-x-0"}`}
          />
        ))}
      </div>
    </header>
  );
}
