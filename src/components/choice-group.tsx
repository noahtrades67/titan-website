"use client";

import { useId } from "react";

const optionClass = {
  cells:
    "flex items-center px-4 py-3 leading-tight transition-colors hover:bg-paper has-checked:bg-ink has-checked:text-sheet",
  underline:
    "border-b-2 border-transparent py-2.5 text-muted transition-colors hover:text-ink has-checked:border-cite has-checked:text-ink",
};

/** A single choice shown as adjacent options. Native radios handle the keys. */
export function ChoiceGroup<T extends string>({
  legend,
  options,
  value,
  onChange,
  variant,
  className,
}: {
  legend: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  variant: keyof typeof optionClass;
  className?: string;
}) {
  const name = useId();
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">{legend}</legend>
      <div className={className}>
        {options.map(({ id, label }) => (
          <label
            key={id}
            className={`relative cursor-pointer text-[0.9375rem] font-medium has-focus-visible:z-1 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cite ${optionClass[variant]}`}
          >
            <input
              type="radio"
              name={name}
              value={id}
              checked={value === id}
              onChange={() => onChange(id)}
              // Stops browsers restoring an old choice that React doesn't know about.
              autoComplete="off"
              className="absolute inset-0 size-full cursor-pointer appearance-none outline-none"
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
