"use client";

import {
  Fragment,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { AnswerText } from "@/components/answer-text";
import { ChoiceGroup } from "@/components/choice-group";
import { SIGNAL_LABEL, SignalMark } from "@/components/signal-mark";
import {
  ENGINES,
  OUTCOMES,
  SCENARIOS,
  SIGNALS,
  type Company,
  type CompanyId,
  type EngineId,
} from "@/lib/answer-examples";

const DIAGNOSIS_ID = "answer-diagnosis";

function Diagnosis({
  name,
  outcome,
  engine,
  why,
  company,
}: {
  name: string;
  outcome: string;
  engine: string;
  why: string;
  company: Company;
}) {
  return (
    <div
      id={DIAGNOSIS_ID}
      className="border-b border-line bg-paper px-5 py-6 md:px-7 lg:col-start-2 lg:row-span-full lg:border-b-0 lg:border-l lg:border-l-ink"
    >
      <div key={`${name} ${outcome} ${why}`} className="settle">
        <h2 className="text-lg leading-snug font-semibold tracking-[-0.01em]">
          Why {name} was {outcome.toLowerCase()}
          <span className="sr-only"> by {engine}</span>
        </h2>
        <p className="mt-2 leading-normal">{why}</p>
        <dl className="mt-5 border-t border-line text-[0.9375rem]">
          {SIGNALS.map(({ key, label }) => {
            const { state, detail } = company[key];
            return (
              <div key={key} className="border-b border-line py-2.5">
                <dt className="flex items-baseline justify-between gap-4 font-medium">
                  {label}
                  <span className="flex items-center gap-2 text-sm font-normal">
                    {SIGNAL_LABEL[state]}
                    <SignalMark state={state} />
                  </span>
                </dt>
                <dd className="mt-0.5 text-sm leading-snug text-muted">
                  {detail}
                </dd>
              </div>
            );
          })}
        </dl>
        <h3 className="mt-5 font-semibold text-cite">What Titan would change</h3>
        <p className="mt-1 text-[0.9375rem] leading-normal">{company.fix}</p>
      </div>
    </div>
  );
}

export function AnswerInspector() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [engineId, setEngineId] = useState<EngineId>("chatgpt");
  const [selected, setSelected] = useState<CompanyId>("A");
  const rowsRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<{ row: HTMLElement; top: number } | null>(null);

  const scenario = SCENARIOS.find(({ id }) => id === scenarioId)!;
  const engine = ENGINES.find(({ id }) => id === engineId)!;
  const answer = scenario.answers[engineId];

  // On small screens the diagnosis opens under its row. Closing one higher up
  // would pull the chosen row off screen, so hold that row where it was.
  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    anchorRef.current = null;
    if (!anchor) return;
    const moved = anchor.row.getBoundingClientRect().top - anchor.top;
    if (moved) window.scrollBy({ top: moved, behavior: "instant" });
  }, [selected]);

  function select(company: CompanyId, row: HTMLElement) {
    if (company === selected) return;
    anchorRef.current = { row, top: row.getBoundingClientRect().top };
    setSelected(company);
  }

  function handleRowKeys(event: KeyboardEvent<HTMLButtonElement>) {
    const rows = [
      ...rowsRef.current!.querySelectorAll<HTMLButtonElement>("button"),
    ];
    const index = rows.indexOf(event.currentTarget);
    const target = {
      ArrowDown: rows[index + 1],
      ArrowUp: rows[index - 1],
      Home: rows[0],
      End: rows[rows.length - 1],
    }[event.key];
    if (!target) return;
    event.preventDefault();
    target.focus();
  }

  return (
    <figure>
      <div className="border border-ink bg-sheet [overflow-anchor:none]">
        <ChoiceGroup
          legend="Industry"
          options={SCENARIOS}
          value={scenarioId}
          onChange={setScenarioId}
          variant="cells"
          className="grid grid-cols-2 border-b border-ink max-md:*:nth-[-n+2]:border-b max-md:*:odd:border-r md:grid-cols-4 md:*:not-last:border-r *:border-ink"
        />
        <div className="border-b border-ink px-5 pt-6 md:px-7">
          <p className="text-sm text-muted">A buyer asks</p>
          <p
            key={scenarioId}
            className="settle mt-1 min-h-[3lh] max-[22rem]:min-h-[4lh] text-xl leading-snug font-medium tracking-[-0.015em] text-balance sm:min-h-[2lh] md:text-2xl lg:min-h-[1lh]"
          >
            {scenario.prompt}
          </p>
          <div className="mt-4 -mb-px sm:flex sm:items-center sm:gap-6">
            <p aria-hidden="true" className="text-[0.9375rem] text-muted">
              Answered by
            </p>
            <ChoiceGroup
              legend="Answer engine"
              options={ENGINES}
              value={engineId}
              onChange={setEngineId}
              variant="underline"
              className="grid grid-cols-2 gap-x-6 sm:flex"
            />
          </div>
        </div>

        <div
          ref={rowsRef}
          className="lg:grid lg:min-h-[43rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[1.3fr_1fr_1fr_0.8fr_auto] xl:min-h-[38rem]"
        >
          {answer.map((entry, index) => {
            const outcome = OUTCOMES[index];
            const name = `Company ${entry.company}`;
            const isSelected = entry.company === selected;
            return (
              <Fragment key={outcome}>
                <button
                  type="button"
                  aria-current={isSelected}
                  aria-controls={DIAGNOSIS_ID}
                  onClick={(event) =>
                    select(entry.company, event.currentTarget)
                  }
                  onKeyDown={handleRowKeys}
                  className="group relative grid w-full cursor-pointer content-center gap-x-6 gap-y-3 border-b border-line px-5 py-5 text-left transition-colors hover:bg-paper/70 focus-visible:z-1 focus-visible:-outline-offset-2 aria-[current=true]:bg-paper sm:grid-cols-[minmax(0,1fr)_9rem] md:px-7 lg:col-start-1"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-cite transition-transform duration-200 group-aria-[current=true]:scale-y-100"
                  />
                  <span
                    key={`${scenarioId} ${engineId}`}
                    className="settle font-serif text-[1.1875rem] leading-[1.45]"
                  >
                    {"text" in entry ? (
                      <AnswerText>{entry.text}</AnswerText>
                    ) : (
                      <span className="font-sans text-base text-muted">
                        {name} does not appear.
                      </span>
                    )}
                  </span>
                  <span className="flex items-baseline justify-between gap-3 text-[0.9375rem] leading-[1.8] font-semibold">
                    <span className={index < 2 ? "text-cite" : undefined}>
                      {outcome}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-normal text-muted transition-colors group-hover:text-ink group-aria-[current=true]:text-ink"
                    >
                      <span className="lg:hidden">{!isSelected && "↓"}</span>
                      <span className="max-lg:hidden">→</span>
                    </span>
                  </span>
                </button>
                {isSelected && (
                  <Diagnosis
                    name={name}
                    outcome={outcome}
                    engine={engine.label}
                    why={entry.why}
                    company={scenario.companies[entry.company]}
                  />
                )}
              </Fragment>
            );
          })}
          <div className="px-5 py-4 text-sm text-muted md:px-7 lg:col-start-1">
            <p className="sr-only">Sources in this answer</p>
            <ol
              key={scenarioId}
              className="settle flex flex-wrap gap-x-6 gap-y-1"
            >
              {scenario.sources.map((source, index) => (
                <li key={source}>
                  <span className="mr-1.5 font-semibold text-cite">
                    [{index + 1}]
                  </span>
                  {source}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm leading-normal text-muted">
        Select a company to see why it was treated that way. These examples are
        illustrative: the companies are placeholders, and we wrote the answers.
        They are not output from the engines named.
      </figcaption>
    </figure>
  );
}
