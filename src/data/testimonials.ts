export interface Testimonial {
  id: number;
  name: string;
  company: string;
  position: string;
  message: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "John Smith",
    company: "ABC Company",
    position: "CEO",
    message:
      "AlriteSoft transformed our vision into a modern platform that exceeded our expectations.",
    avatar: "/images/testimonials/john.webp",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    company: "Bright Solutions",
    position: "Founder",
    message:
      "Professional team, excellent communication, and outstanding results.",
    avatar: "/images/testimonials/sarah.webp",
  },
];