import { CtaBand } from "./cta-band";

/** The homepage sign-off. Everything the reader has descended through leads here. */
export function Closing() {
  return (
    <CtaBand
      lines={["Your next customer", "is already", "in your funnel."]}
      body="You have not measured them yet. Give us thirty minutes and we will return a depth reading on a sample of your own accounts - before anyone mentions price."
      primary={{ label: "Book a strategy call", href: "/demo" }}
      secondary={{ label: "Explore how it works", href: "/solutions" }}
      footnotes={["Reply within one business day", "Thirty minutes, no deck", "SOC 2 Type II"]}
    />
  );
}
