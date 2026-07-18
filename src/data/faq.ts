export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export const faq: FAQ[] = [
  {
    id: 1,
    question: "How long does a project usually take?",
    answer:
      "The timeline depends on the project's complexity. Most projects take between 4 and 12 weeks.",
  },
  {
    id: 2,
    question: "Do you provide maintenance after launch?",
    answer:
      "Yes. We offer ongoing maintenance, updates, security monitoring, and technical support.",
  },
  {
    id: 3,
    question: "Can you redesign my existing website?",
    answer:
      "Absolutely. We can redesign and modernize existing websites while preserving important content.",
  },
];