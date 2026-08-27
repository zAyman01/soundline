import { NextResponse } from "next/server";
import { demoRequestSchema, fieldErrors, soundingReference } from "@/lib/validation";

/**
 * Demo requests. This is a portfolio demonstration, so requests are validated
 * and logged rather than persisted - swapping the log for a CRM write is the
 * only change needed to make it real.
 */
export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Expected a JSON body." }, { status: 400 });
  }

  const result = demoRequestSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ fields: fieldErrors(result.error) }, { status: 422 });
  }

  // Honeypot: a filled field means a bot. Answer as if it worked.
  if (result.data.vessel) {
    return NextResponse.json({ ok: true, reference: soundingReference() });
  }

  const reference = soundingReference();

  console.info("[demo] request received", {
    reference,
    company: result.data.company,
    companySize: result.data.companySize,
    goals: result.data.goals,
  });

  // Stands in for the CRM write, so the client exercises a real pending state.
  await new Promise((resolve) => setTimeout(resolve, 700));

  return NextResponse.json({ ok: true, reference });
}
