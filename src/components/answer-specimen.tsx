import type { ReactNode } from "react";

function Cite({ children }: { children: ReactNode }) {
  return (
    <sup className="ml-0.5 font-sans text-[0.625em] font-semibold text-cite">
      [{children}]
    </sup>
  );
}

const passages: { text: ReactNode; outcome: string; reason: string }[] = [
  {
    text: (
      <>
        For a plant your size, start with <strong>Company A</strong>. It
        publishes its service terms in full, and two trade publications
        reference its work.
        <Cite>1</Cite>
        <Cite>2</Cite>
      </>
    ),
    outcome: "Recommended",
    reason: "Clear facts, confirmed by independent sources.",
  },
  {
    text: (
      <>
        <strong>Company B</strong> also covers your region.
        <Cite>3</Cite>
      </>
    ),
    outcome: "Cited",
    reason: "Named by a source, with no reason to choose it.",
  },
  {
    text: (
      <>
        <strong>Company C</strong> may offer this, but I could not confirm the
        details.
      </>
    ),
    outcome: "Uncertain",
    reason: "Its own site left the question open.",
  },
  {
    text: (
      <span className="font-sans text-base text-muted">
        Company D does not appear.
      </span>
    ),
    outcome: "Absent",
    reason: "The buyer never learns it was an option.",
  },
];

export function AnswerSpecimen() {
  return (
    <figure>
      <div className="border border-ink bg-sheet">
        <p className="border-b border-ink px-5 py-4 text-[0.9375rem] leading-snug font-medium md:px-7">
          Who should we use for industrial chiller maintenance in the Midwest?
        </p>
        <ul>
          {passages.map(({ text, outcome, reason }) => (
            <li
              key={outcome}
              className="grid border-b border-line last:border-b-0 sm:grid-cols-[minmax(0,1fr)_13rem]"
            >
              <p className="px-5 pt-5 pb-3 font-serif text-[1.1875rem] leading-[1.45] sm:pb-5 md:px-7 [&_strong]:font-semibold">
                {text}
              </p>
              <p className="px-5 pb-5 text-sm leading-snug text-muted sm:border-l sm:border-line sm:pt-[1.4rem]">
                <span className="block font-semibold text-cite">{outcome}</span>
                {reason}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        An illustrative answer with our notes in the margin. The companies are
        placeholders.
      </figcaption>
    </figure>
  );
}
