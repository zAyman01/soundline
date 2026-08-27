"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { ChipField, SegmentedField, TextAreaField, TextField } from "./fields";
import { SuccessTicket } from "./success-ticket";
import {
  COMPANY_SIZES,
  GOALS,
  emptyDemoForm,
  fieldErrors,
  stepOneSchema,
  stepTwoSchema,
  type DemoFormValues,
} from "@/lib/validation";

type Status = "editing" | "submitting" | "failed";

export function DemoForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [values, setValues] = useState<DemoFormValues>(emptyDemoForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("editing");
  const [reference, setReference] = useState<string | null>(null);

  const headingRef = useRef<HTMLParagraphElement>(null);

  const set = <K extends keyof DemoFormValues>(key: K, value: DemoFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key as string];
      return next;
    });
  };

  const goToStepTwo = () => {
    const result = stepOneSchema.safeParse(values);
    if (!result.success) {
      setErrors(fieldErrors(result.error));
      return;
    }
    setErrors({});
    setStep(2);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();

    // Pressing Enter on step one means "continue", not "send".
    if (step === 1) {
      goToStepTwo();
      return;
    }

    const result = stepTwoSchema.safeParse(values);
    if (!result.success) {
      setErrors(fieldErrors(result.error));
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload: unknown = await response.json();

      if (!response.ok) {
        const fields =
          typeof payload === "object" && payload !== null && "fields" in payload
            ? (payload as { fields?: Record<string, string> }).fields
            : undefined;

        if (fields) {
          setErrors(fields);
          setStatus("editing");
          if (Object.keys(fields).some((key) => key in stepOneSchema.shape)) setStep(1);
          return;
        }

        setStatus("failed");
        return;
      }

      const ok = payload as { reference?: string };
      setReference(ok.reference ?? "SL-0000-00");
    } catch {
      setStatus("failed");
    }
  };

  if (reference) {
    return <SuccessTicket reference={reference} name={values.name} company={values.company} />;
  }

  return (
    <form onSubmit={submit} noValidate className="relative">
      {/* Progress - a two-mark depth scale, not a decorative bar */}
      <div className="flex items-center gap-4">
        {([1, 2] as const).map((mark) => (
          <div key={mark} className="flex flex-1 flex-col gap-2">
            <span
              aria-hidden="true"
              className={cn(
                "h-[2px] w-full origin-left bg-sand transition-transform",
                "duration-[var(--dur-slow)] ease-[var(--ease-out-depth)]",
                step >= mark ? "scale-x-100" : "scale-x-0",
              )}
            />
            <span
              className={cn(
                "u-label text-[0.55rem] transition-colors duration-[var(--dur-base)]",
                step >= mark ? "text-fg" : "text-fg-faint",
              )}
            >
              {mark === 1 ? "Who you are" : "What you need"}
            </span>
          </div>
        ))}
      </div>

      <p
        ref={headingRef}
        tabIndex={-1}
        className="mt-8 font-display text-[1.25rem] text-fg outline-none"
      >
        {step === 1 ? "Start with the basics." : "Now the useful part."}
      </p>
      <p className="mt-2 max-w-[44ch] text-[0.9rem] leading-relaxed text-fg-muted">
        {step === 1
          ? "Three fields. We look your company up before the call so we do not spend it on discovery."
          : "This decides what we prepare. Pick anything close - we will confirm on the call."}
      </p>

      <div className="mt-8 space-y-6">
        {step === 1 ? (
          <>
            <TextField
              label="Full name"
              value={values.name}
              onChange={(value) => set("name", value)}
              error={errors.name}
              autoComplete="name"
              placeholder="Dana Ellery"
            />
            <TextField
              label="Work email"
              type="email"
              value={values.email}
              onChange={(value) => set("email", value)}
              error={errors.email}
              autoComplete="email"
              placeholder="dana@yourcompany.com"
            />
            <TextField
              label="Company"
              value={values.company}
              onChange={(value) => set("company", value)}
              error={errors.company}
              autoComplete="organization"
              placeholder="Northmark Logistics"
            />
          </>
        ) : (
          <>
            <SegmentedField
              label="Company size"
              options={COMPANY_SIZES}
              value={values.companySize}
              onChange={(value) => set("companySize", value)}
              error={errors.companySize}
            />
            <ChipField
              label="What are you trying to fix?"
              hint="Pick any"
              options={GOALS}
              values={values.goals}
              onToggle={(goal) =>
                set(
                  "goals",
                  values.goals.includes(goal)
                    ? values.goals.filter((item) => item !== goal)
                    : [...values.goals, goal],
                )
              }
              error={errors.goals}
            />
            <TextAreaField
              label="Anything we should read first?"
              hint="Optional"
              value={values.context ?? ""}
              onChange={(value) => set("context", value)}
              error={errors.context}
              placeholder="We run HubSpot plus a Snowflake warehouse, and our current score has not been retrained since 2022."
            />
          </>
        )}
      </div>

      {/* Honeypot. Positioned off-screen rather than display:none so bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="vessel">Vessel name</label>
        <input
          id="vessel"
          name="vessel"
          tabIndex={-1}
          autoComplete="off"
          value={values.vessel}
          onChange={(event) => set("vessel", event.target.value)}
        />
      </div>

      {status === "failed" ? (
        <p
          role="alert"
          className="mt-6 rounded-[6px] border border-beacon/50 bg-beacon/10 px-4 py-3 text-[0.88rem] text-fg"
        >
          That did not send. Check your connection and try again, or email{" "}
          <a
            href="mailto:sounding@soundline.co"
            className="text-sand underline underline-offset-4"
          >
            sounding@soundline.co
          </a>{" "}
          and we will pick it up from there.
        </p>
      ) : null}

      <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-rule pt-6">
        {step === 2 ? (
          <Button
            type="button"
            variant="ghost"
            size="lg"
            onClick={() => {
              setStep(1);
              setErrors({});
            }}
          >
            Back
          </Button>
        ) : null}

        {step === 1 ? (
          <Button key="continue" type="button" size="lg" withArrow onClick={goToStepTwo}>
            Continue
          </Button>
        ) : (
          <Button
            key="send"
            type="submit"
            size="lg"
            withArrow
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending" : "Request a sounding"}
          </Button>
        )}

        <p className="u-mono text-[0.7rem] text-fg-faint">
          {step === 1 ? "Takes about forty seconds" : "We reply within one business day"}
        </p>
      </div>
    </form>
  );
}
