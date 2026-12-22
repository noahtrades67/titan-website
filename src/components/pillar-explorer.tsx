"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnswerText } from "@/components/answer-text";
import { ChoiceGroup } from "@/components/choice-group";
import { SIGNAL_LABEL, SignalMark } from "@/components/signal-mark";
import { PILLARS, type Pillar } from "@/lib/pillars";

const PHASES = [
  { id: "before", label: "Before AEO" },
  { id: "after", label: "After AEO" },
] as const;

type Phase = (typeof PHASES)[number]["id"];

function PillarView({ pillar, phase }: { pillar: Pillar; phase: Phase }) {
  const after = phase === "after";
  return (
    <div className="flex h-full flex-col">
      <div className="grow px-5 pt-6 pb-7 md:px-8 md:pt-8">
        <h4 className="font-semibold">
          {after ? "What we change" : "What we audit"}
        </h4>
        <p className="mt-1.5 max-w-[40rem] text-lg leading-relaxed">
          {after ? pillar.optimize : pillar.audit}
        </p>
        <dl className="mt-6 border-t border-line">
          {pillar.checks.map((check) => {
            const state = after ? "clear" : check.beforeState;
            return (
              <div
                key={check.label}
                className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)_5.5rem]"
              >
                <dt className="font-medium">{check.label}</dt>
                <dd className="leading-snug text-muted max-sm:order-last max-sm:col-span-2">
                  {after ? check.after : check.before}
                </dd>
                <dd className="flex items-center justify-end gap-2 self-start text-sm leading-6">
                  {SIGNAL_LABEL[state]}
                  <SignalMark state={state} />
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
      <div className="border-t border-ink px-5 py-6 md:px-8">
        <h4 className="text-sm text-muted">
          What an answer engine could say {after ? "after" : "before"} the work
        </h4>
        <p className="mt-2 max-w-[42rem] font-serif text-xl leading-normal md:text-[1.375rem]">
          <AnswerText>{after ? pillar.answerAfter : pillar.answerBefore}</AnswerText>
        </p>
      </div>
    </div>
  );
}

export function PillarExplorer() {
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<Phase>("before");
  const tabsRef = useRef<HTMLDivElement>(null);

  function handleTabKeys(event: KeyboardEvent) {
    const last = PILLARS.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabsRef.current
      ?.querySelectorAll<HTMLButtonElement>("[role=tab]")
      [next].focus();
  }

  return (
    <figure>
      <div className="border border-ink bg-sheet lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="What we audit and optimize"
          onKeyDown={handleTabKeys}
          className="grid grid-cols-2 border-b border-ink lg:grid-cols-1 lg:grid-rows-4 lg:border-r lg:border-b-0"
        >
          {PILLARS.map(({ id, name, question }, index) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`pillar-tab-${id}`}
              aria-selected={index === active}
              aria-controls={`pillar-panel-${id}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              className="flex cursor-pointer flex-col justify-center border-line px-4 py-3.5 text-left transition-colors hover:bg-paper focus-visible:z-1 focus-visible:-outline-offset-4 aria-selected:bg-ink aria-selected:text-sheet aria-selected:outline-sheet max-lg:odd:border-r max-lg:nth-[-n+2]:border-b md:px-7 lg:not-last:border-b"
            >
              <span className="leading-tight font-semibold lg:text-xl lg:tracking-[-0.015em]">
                {name}
              </span>
              <span className="mt-1.5 opacity-75 max-lg:hidden">{question}</span>
            </button>
          ))}
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-x-6 border-b border-ink max-md:*:w-full md:pl-8">
            <p className="py-3 text-sm text-muted max-md:hidden">
              Company C, from the maintenance example
            </p>
            <ChoiceGroup
              legend="Compare the company before and after AEO"
              options={PHASES}
              value={phase}
              onChange={setPhase}
              variant="cells"
              className="grid grid-cols-2 *:justify-center max-md:*:first:border-r md:*:border-l *:border-ink md:*:px-7"
            />
          </div>
          {/* Every state shares one grid cell, so switching never moves the page. */}
          <div className="grid grow">
            {PILLARS.map((pillar, index) => (
              <div
                key={pillar.id}
                role="tabpanel"
                id={`pillar-panel-${pillar.id}`}
                aria-labelledby={`pillar-tab-${pillar.id}`}
                tabIndex={index === active ? 0 : -1}
                className={`grid min-w-0 focus-visible:-outline-offset-4 [grid-area:1/1] ${index === active ? "" : "invisible"}`}
              >
                {PHASES.map(({ id }) => (
                  <div
                    key={id}
                    className={`min-w-0 [grid-area:1/1] ${index === active && id === phase ? "settle" : "invisible"}`}
                  >
                    <PillarView pillar={pillar} phase={id} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 max-w-[46rem] text-sm leading-normal text-muted">
        An illustrative example with a placeholder company. No agency controls
        what an engine says. We improve what it can find, read and verify.
      </figcaption>
    </figure>
  );
}
