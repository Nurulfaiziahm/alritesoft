export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  technologies: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "EEINA",
    category: "Recipe Platform",
    image: "/images/projects/eeina.webp",
    description:
      "A multilingual recipe platform with meal planning and nutrition tracking.",
    technologies: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 2,
    title: "Restaurant Ordering",
    category: "Web Application",
    image: "/images/projects/restaurant.webp",
    description:
      "Digital ordering system for restaurants with online payment integration.",
    technologies: ["React", "Express", "PostgreSQL"],
  },
];
