const ENGINES = ["ChatGPT", "Claude", "Perplexity", "Grok"];
const PLACEHOLDER = "yourdomain.com";

const questions = [
  ["What does ", " do?"],
  ["Who competes with ", "?"],
  ["Is ", " a good choice?"],
];

const siteChecks = [
  ["", "/robots.txt"],
  ["", "/sitemap.xml"],
  ["Structured data on ", ""],
];

function CheckList({
  title,
  lines,
  domain,
  ready,
}: {
  title: string;
  lines: string[][];
  domain: string;
  ready: boolean;
}) {
  return (
    <>
      <h4 className="mt-4 text-sm font-semibold">{title}</h4>
      <ul className="mt-1.5 text-sm leading-6 text-muted max-[22rem]:text-[0.8125rem] max-[22rem]:tracking-tight">
        {lines.map(([start, end]) => (
          // One line each, however long the domain is, so typing never moves the form.
          <li key={start + end} className="truncate">
            {start}
            <span
              className={`transition-colors ${ready ? "font-medium text-ink" : ""}`}
            >
              {domain}
            </span>
            {end}
          </li>
        ))}
      </ul>
    </>
  );
}

/** What the free audit covers, filled in with the visitor's domain. */
export function AuditPreview({ domain }: { domain?: string }) {
  const shown = domain ?? PLACEHOLDER;
  const ready = Boolean(domain);
  return (
    <section
      aria-label="Audit preview"
      className="border border-line bg-paper px-3 py-4 sm:px-4"
    >
      <h3 className="text-sm text-muted">What we will check for</h3>
      <p
        className={`truncate text-xl leading-snug font-medium tracking-[-0.015em] transition-colors ${ready ? "text-ink" : "text-muted"}`}
      >
        {shown}
      </p>
      <ul className="mt-3 grid grid-cols-2 border border-line bg-sheet text-center text-sm *:border-line *:py-1.5 max-sm:*:odd:border-r max-sm:*:nth-[-n+2]:border-b sm:grid-cols-4 sm:*:not-last:border-r">
        {ENGINES.map((engine) => (
          <li key={engine}>{engine}</li>
        ))}
      </ul>
      <CheckList
        title="We ask each engine"
        lines={questions}
        domain={shown}
        ready={ready}
      />
      <CheckList
        title="We read on your site"
        lines={siteChecks}
        domain={shown}
        ready={ready}
      />
    </section>
  );
}
