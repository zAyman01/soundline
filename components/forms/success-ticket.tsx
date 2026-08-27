"use client";

import { useEffect, useRef } from "react";
import { CopyValue } from "@/components/ui/copy-value";
import { ButtonLink } from "@/components/ui/button";

const NEXT_STEPS = [
  {
    when: "Within 1 business day",
    what: "A solutions engineer replies with two times and a short list of what to have ready.",
  },
  {
    when: "On the call, 30 minutes",
    what: "We look at your funnel, your current score, and where the two disagree. No deck.",
  },
  {
    when: "Within a week",
    what: "A read-only connection and depth readings on a sample of your own accounts.",
  },
];

/**
 * Confirmation as a sounding ticket: a reference the reader can quote back, and
 * a plain statement of what happens next. An empty "thanks!" screen wastes the
 * one moment the reader is most willing to keep reading.
 */
export function SuccessTicket({
  reference,
  name,
  company,
}: {
  reference: string;
  name: string;
  company: string;
}) {
  const firstName = name.trim().split(" ")[0] || "there";
  const ref = useRef<HTMLDivElement>(null);

  // The form was taller than the viewport, so confirm where the reader is
  // looking rather than leaving them halfway down a screen that just changed.
  useEffect(() => {
    ref.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, []);

  return (
    <div ref={ref} role="status" aria-live="polite">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-kelp/50"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4 text-kelp" aria-hidden="true">
            <path
              d="m3 8.4 3.2 3.2L13 4.8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <p className="u-label text-kelp">Request logged</p>
      </div>

      <h2 className="u-display mt-7 max-w-[18ch] text-display-m text-fg">
        Thanks, {firstName}. We have {company} on the list.
      </h2>

      <div className="mt-8 rounded-[10px] border border-rule-strong bg-[rgb(4_18_30_/_0.4)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="u-label text-[0.55rem] text-fg-faint">Your reference</p>
            <CopyValue
              value={reference}
              label={reference}
              className="u-mono mt-1.5 text-[1.05rem] text-sand"
            />
          </div>
          <p className="u-mono max-w-[26ch] text-[0.72rem] leading-snug text-fg-faint">
            Quote this if you email us before we reach you.
          </p>
        </div>
      </div>

      <ol className="mt-8">
        {NEXT_STEPS.map((step) => (
          <li key={step.when} className="flex gap-5 border-t border-rule py-4">
            <span className="u-mono w-[10rem] shrink-0 text-[0.72rem] text-sand">
              {step.when}
            </span>
            <span className="text-[0.9rem] leading-relaxed text-fg-muted">{step.what}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/work/northmark-logistics" variant="ghost" withArrow>
          Read the Northmark story
        </ButtonLink>
        <ButtonLink href="/solutions" variant="quiet">
          See the platform
        </ButtonLink>
      </div>
    </div>
  );
}
