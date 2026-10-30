export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  body?: string[];
};

export const posts: Post[] = [
  {
    slug: "multi-tenant-laravel-saas",
    title: "Multi-tenancy in Laravel without turning it into a puzzle",
    excerpt:
      "Notes on running a school, course and tuition platform as one Laravel codebase serving many organisations — where to put the boundary between tenants, and what it costs you later.",
    category: "Architecture",
    readTime: "9 min",
    date: "2025-09-18",
    body: [
      "A Laravel SaaS product for educational institutions starts life innocently. One school signs up, you deploy it, everyone is happy. Then a second school joins, and suddenly every query has to answer a question it was never written to ask: whose data am I looking at?",
      "The mistake I have seen most often is pushing tenant awareness down into the model layer, scattered across a dozen relationships. It works until the day someone adds a query that forgets. The alternative that has held up better for me is to make the tenant boundary explicit and central — a scope that every tenant-bound query goes through, so the default is safe rather than the exception.",
      "In practice that means three things. The tenant identifier is resolved once per request and held in a single place. Every tenant-bound table carries the identifier in a form the database can index. And the rule is that a query without a tenant scope is treated as a bug, not a shortcut.",
      "Migrations are where this pays off. Adding the tenant column to an existing table is tedious, but doing it before the second customer arrives is much cheaper than retrofitting it onto a live multi-tenant system later.",
      "The part people forget is the admin side. Super-admin views, support tooling and reporting need to reach across tenants deliberately, and having an explicit, logged way to do that is much better than every developer quietly dropping a where clause.",
    ],
  },
  {
    slug: "shopify-app-development-that-does-not-rot",
    title: "Shopify app development that does not rot",
    excerpt:
      "Notes on building and maintaining Shopify apps on Laravel — webhooks, background jobs and the parts of an app that only show up when a merchant has been using it for two years.",
    category: "Backend",
    readTime: "7 min",
    date: "2025-06-03",
    body: [
      "Shopify apps have a shape that is quite different from a normal web application. The storefront is not yours, the data is partly theirs, and the way your app talks to a merchant's store is through an API with rate limits and a webhook contract.",
      "The first decision is where the work happens. A webhook arrives, the app has a few hundred milliseconds to acknowledge it, and then the real processing should happen somewhere else — a queue worker. Treating the webhook handler as the worker is the classic way to end up with failed deliveries when a merchant's catalogue is large.",
      "The second decision is what you trust. Shopify's data is a snapshot. Prices change, products get deleted, orders get cancelled. An app that assumes its copy of the truth is correct will eventually present a merchant with a number they know is wrong, and no amount of good UI makes that acceptable.",
      "Maintenance is the part nobody plans for. A Shopify API version has a shelf life, and the app keeps running after the version it was built on is deprecated. The work is small if you keep the API calls in one place and the response shapes in one place. It becomes a rewrite if those calls are sprinkled across the codebase.",
    ],
  },
  {
    slug: "maintaining-codeigniter-and-building-with-laravel",
    title: "Maintaining CodeIgniter, building with Laravel",
    excerpt:
      "A note on working in two PHP eras at once — keeping a CodeIgniter point of sale running while building new Laravel products, and what each one is genuinely good at.",
    category: "Laravel",
    readTime: "6 min",
    date: "2025-02-11",
    body: [
      "A codebase does not have to be young to be worth maintaining. A CodeIgniter point of sale that handles a counter's worth of transactions is a perfectly good system, and rewriting it for a framework's sake is work nobody asked for and everybody pays for.",
      "What CodeIgniter still does well is being small and explicit. There is no service container to learn and no magic to trace when something behaves unexpectedly. For a system that has to keep working while the shop is open, that predictability is worth more than modern conveniences.",
      "Where the framework choice really matters is on new work. Laravel gives queues, eloquent, policies and a scheduler that are difficult to rebuild, and for multi-tenant SaaS products those are the parts you end up writing yourself anyway.",
      "The practical advice is to split the work cleanly. Leave the legacy system doing what it does well and avoid making it the place where new features land. When there is a real need to share data between the two, do it at the database level with a well-defined interface rather than reaching into the old codebase's controllers.",
      "Learning PHP properly first is what makes both paths easier. Frameworks come and go; the language underneath them does not.",
    ],
  },
];

export const featuredPosts = posts.slice(0, 3);
