export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  href: string;
}

export const services: Service[] = [
  {
    id: 1,
    title: "Website Development",
    description:
      "Modern, responsive websites built for performance and business growth.",
    icon: "🌐",
    href: "/services/website-development",
  },
  {
    id: 2,
    title: "Web Application",
    description: "Custom web applications tailored to your business workflow.",
    icon: "💻",
    href: "/services/web-application-development",
  },
  {
    id: 3,
    title: "E-Commerce",
    description:
      "Scalable online stores with secure payments and inventory management.",
    icon: "🛒",
    href: "/services/ecommerce-development",
  },
  {
    id: 4,
    title: "UI/UX Design",
    description:
      "Beautiful and intuitive user experiences that customers love.",
    icon: "🎨",
    href: "/services/ui-ux-design",
  },
  {
    id: 5,
    title: "Website Maintenance",
    description: "Keep your website secure, updated, and running smoothly.",
    icon: "🛠️",
    href: "/services/website-maintenance",
  },
  {
    id: 6,
    title: "Performance & SEO",
    description: "Improve speed, visibility, and search engine rankings.",
    icon: "🚀",
    href: "/services/performance-seo",
  },
];
