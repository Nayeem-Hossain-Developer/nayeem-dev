export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
};

export const posts: Post[] = [
  {
    slug: "edge-rendering-in-production",
    title: "Edge rendering in production: what actually changed for us",
    excerpt:
      "A pragmatic account of moving a high-traffic Next.js storefront to the edge — the wins, the gotchas, and the parts we rolled back.",
    category: "Performance",
    readTime: "8 min",
    date: "2025-08-14",
  },
  {
    slug: "designing-idempotent-payment-webhooks",
    title: "Designing idempotent payment webhooks",
    excerpt:
      "Retries, out-of-order events and duplicate charges are normal, not exceptional. Here is the state machine that keeps our billing engine honest.",
    category: "Architecture",
    readTime: "11 min",
    date: "2025-05-02",
  },
  {
    slug: "tailwind-tokens-at-scale",
    title: "Scaling design tokens with Tailwind across four product teams",
    excerpt:
      "How a single token pipeline kept a growing organisation visually consistent without slowing anyone down.",
    category: "Frontend",
    readTime: "6 min",
    date: "2025-01-21",
  },
];
