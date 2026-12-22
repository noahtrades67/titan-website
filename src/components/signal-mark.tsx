import type { SignalState } from "@/lib/answer-examples";

export const SIGNAL_LABEL: Record<SignalState, string> = {
  clear: "Clear",
  partial: "Partial",
  missing: "Missing",
};

const FILL: Record<SignalState, string> = {
  clear: "border-cite bg-cite",
  partial:
    "border-ink bg-[linear-gradient(to_right,var(--color-ink)_50%,transparent_50%)]",
  missing: "border-ink",
};

/** Full, half or empty square. Always pair it with the state in words. */
export function SignalMark({ state }: { state: SignalState }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-2.5 shrink-0 border ${FILL[state]}`}
    />
  );
}
