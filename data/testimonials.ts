export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  accent: "violet" | "cyan" | "pink" | "emerald";
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Nayeem took a system nobody fully understood and turned it into something the whole team could extend. The migration landed with zero downtime and the new API is genuinely pleasant to work with.",
    name: "Elena Vargas",
    role: "VP Engineering",
    company: "Northwind Labs",
    initials: "EV",
    accent: "violet",
  },
  {
    quote:
      "We had three agencies quote this. Nayeem was the only one who asked the right questions up front, and the result was better than the mockups we approved.",
    name: "Marcus Reid",
    role: "Founder",
    company: "Atlas Travel",
    initials: "MR",
    accent: "cyan",
  },
  {
    quote:
      "Our deploys went from a weekly ritual of crossed fingers to a one-command pipeline. That alone changed how our team ships.",
    name: "Priya Raman",
    role: "CTO",
    company: "Coreline Systems",
    initials: "PR",
    accent: "pink",
  },
  {
    quote:
      "Rare combination: deep technical depth and genuinely good communication. Every handover document was accurate and every deadline was met.",
    name: "Tom Whitfield",
    role: "Product Director",
    company: "Studio Meridian",
    initials: "TW",
    accent: "emerald",
  },
];
