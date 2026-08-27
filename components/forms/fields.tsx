"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/* -------------------------------------------------------------------------- */
/* Field shell - label, control, error. One layout for every control type.     */
/* -------------------------------------------------------------------------- */

function FieldShell({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: (props: { id: string; describedBy?: string }) => ReactNode;
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ");

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="u-label text-[0.6rem] text-fg-faint">
          {label}
        </label>
        {hint ? (
          <span id={hintId} className="u-mono text-[0.65rem] text-fg-faint">
            {hint}
          </span>
        ) : null}
      </div>

      <div className="mt-2">{children({ id, describedBy: describedBy || undefined })}</div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="u-mono mt-2 flex items-start gap-1.5 text-[0.72rem] leading-snug text-beacon"
        >
          <span
            aria-hidden="true"
            className="mt-[0.35em] block h-1 w-1 shrink-0 rotate-45 bg-beacon"
          />
          {error}
        </p>
      ) : null}
    </div>
  );
}

const controlBase =
  "w-full rounded-[6px] border bg-[rgb(4_18_30_/_0.45)] px-3.5 py-3 text-[0.95rem] " +
  "text-fg placeholder:text-fg-faint placeholder:opacity-60 " +
  "transition-[border-color,background-color] " +
  "duration-[var(--dur-fast)] focus:outline-none focus-visible:border-sand";

/* -------------------------------------------------------------------------- */

export function TextField({
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  type = "text",
  placeholder,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  hint?: string;
  type?: "text" | "email";
  placeholder?: string;
  autoComplete?: string;
}) {
  const id = useId();

  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      {({ id: controlId, describedBy }) => (
        <input
          id={controlId}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          className={cn(controlBase, error ? "border-beacon" : "border-rule-strong")}
        />
      )}
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  error,
  hint,
  placeholder,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  placeholder?: string;
  rows?: number;
}) {
  const id = useId();

  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      {({ id: controlId, describedBy }) => (
        <textarea
          id={controlId}
          rows={rows}
          value={value}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            controlBase,
            "resize-none leading-relaxed",
            error ? "border-beacon" : "border-rule-strong",
          )}
        />
      )}
    </FieldShell>
  );
}

/* -------------------------------------------------------------------------- */
/* Segmented control - one choice, all options visible                         */
/* -------------------------------------------------------------------------- */

export function SegmentedField<T extends string>({
  label,
  options,
  value,
  onChange,
  error,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  error?: string;
}) {
  const id = useId();

  return (
    <fieldset>
      <legend className="u-label text-[0.6rem] text-fg-faint">{label}</legend>
      <div
        role="radiogroup"
        aria-label={label}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 flex flex-wrap overflow-hidden rounded-[6px] border border-rule-strong"
      >
        {options.map((option, index) => {
          const selected = option === value;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option)}
              className={cn(
                "u-mono flex-1 px-3 py-3 text-[0.78rem] whitespace-nowrap",
                "transition-colors duration-[var(--dur-fast)]",
                index > 0 && "border-l border-rule-strong",
                selected
                  ? "bg-sand text-sound-950"
                  : "text-fg-muted hover:bg-[rgb(201_221_221_/_0.06)] hover:text-fg",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="u-mono mt-2 text-[0.72rem] text-beacon">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

/* -------------------------------------------------------------------------- */
/* Chips - several choices                                                     */
/* -------------------------------------------------------------------------- */

export function ChipField<T extends string>({
  label,
  hint,
  options,
  values,
  onToggle,
  error,
}: {
  label: string;
  hint?: string;
  options: readonly T[];
  values: T[];
  onToggle: (value: T) => void;
  error?: string;
}) {
  const id = useId();

  return (
    <fieldset>
      <div className="flex items-baseline justify-between gap-4">
        <legend className="u-label text-[0.6rem] text-fg-faint">{label}</legend>
        {hint ? <span className="u-mono text-[0.65rem] text-fg-faint">{hint}</span> : null}
      </div>

      <div
        className="mt-3 flex flex-wrap gap-2"
        aria-describedby={error ? `${id}-error` : undefined}
      >
        {options.map((option) => {
          const selected = values.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => onToggle(option)}
              className={cn(
                "inline-flex items-center gap-2 rounded-[6px] border px-3.5 py-2 text-[0.85rem]",
                "transition-colors duration-[var(--dur-fast)]",
                selected
                  ? "border-sand bg-sand/12 text-sand"
                  : "border-rule-strong text-fg-muted hover:border-fg-faint hover:text-fg",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block h-[7px] w-[7px] rotate-45 transition-colors duration-[var(--dur-fast)]",
                  selected ? "bg-sand" : "bg-rule-strong",
                )}
              />
              {option}
            </button>
          );
        })}
      </div>

      {error ? (
        <p id={`${id}-error`} role="alert" className="u-mono mt-2 text-[0.72rem] text-beacon">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
