export type FaqItem = {
  readonly question: string;
  readonly answer: string;
};

export const faqItems: readonly FaqItem[] = [
  {
    question: "How long does a project take?",
    answer:
      "Most custom software builds run eight to twelve weeks from discovery to launch. A focused website can be ready in four to six weeks. We give you a fixed timeline before we start coding.",
  },
  {
    question: "How is pricing structured?",
    answer:
      "We quote a fixed price after the discovery phase, so you know the full cost upfront. No hourly surprises, no hidden fees. You pay for the work, not for agency overhead.",
  },
  {
    question: "Do I own the code?",
    answer:
      "Yes. You get the full source code and clean documentation at handover. The code is yours, with nothing tying you to us. We build it to run without us.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We stay for support: bug fixes, updates, and a proper transition to whoever maintains it next. Ongoing maintenance is available if you would rather we kept it.",
  },
  {
    question: "Can you work with our existing tools?",
    answer:
      "Yes. We connect the systems you already run, from your CRM to your internal databases. Automation is built to fit around them, not to replace them.",
  },
];
