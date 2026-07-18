export interface Industry {
  id: number;
  title: string;
  description: string;
  image: string;
}

export const industries: Industry[] = [
  {
    id: 1,
    title: "Healthcare",
    description:
      "Digital healthcare platforms, appointment systems, and patient portals.",
    image: "/images/industries/healthcare.webp",
  },
  {
    id: 2,
    title: "Education",
    description:
      "Learning management systems and online education platforms.",
    image: "/images/industries/education.webp",
  },
  {
    id: 3,
    title: "Real Estate",
    description:
      "Property listing websites and real estate management systems.",
    image: "/images/industries/real-estate.webp",
  },
  {
    id: 4,
    title: "Food & Beverage",
    description:
      "Restaurant websites, ordering systems, and delivery platforms.",
    image: "/images/industries/food.webp",
  },
];