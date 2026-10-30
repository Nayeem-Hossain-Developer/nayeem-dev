import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";

import { posts } from "@data/posts";
import { siteConfig } from "@data/site";
import { ButtonLink } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return buildMetadata({
      title: "Insight not found",
      description: "This insight does not exist.",
      path: `/insights/${slug}`,
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/insights/${post.slug}`,
    type: "article",
  });
}

export default async function InsightPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);

  if (!post) notFound();

  return (
    <article className="relative mx-auto w-full max-w-3xl px-4 pt-36 pb-24 sm:px-6 lg:px-8">
      <ButtonLink href="/#insights" variant="ghost" size="sm">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All insights
      </ButtonLink>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-4 text-xs text-faint">
          <span className="rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3 py-1 text-cyan-300">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readTime}
          </span>
        </div>

        <h1 className="mt-6 font-display text-3xl font-semibold leading-tight text-fg sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{post.excerpt}</p>
      </header>

      <div className="glass mt-12 rounded-[var(--radius-card)] p-7 sm:p-10">
        <p className="text-base leading-relaxed text-muted">
          This is a placeholder article body. Replace the content of{" "}
          <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-sm text-cyan-300">
            src/app/insights/[slug]/page.tsx
          </code>{" "}
          with your published piece — or point the card links in{" "}
          <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-sm text-cyan-300">
            data/posts.ts
          </code>{" "}
          at your real blog.
        </p>
      </div>

      <footer className="mt-12 border-t border-white/10 pt-8">
        <p className="text-sm text-muted">
          Questions about this topic?{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-cyan-300 underline-offset-4 hover:underline"
          >
            Get in touch
          </a>
          .
        </p>
      </footer>
    </article>
  );
}
