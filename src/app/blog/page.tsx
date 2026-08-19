import type { Metadata } from "next";
import Link from "next/link";
import { format } from "date-fns";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { blogPosts } from "@/lib/constants/blog-posts";
import { practiceAreas } from "@/lib/constants/practice-areas";
import { siteConfig } from "@/lib/constants/site-config";

export const metadata: Metadata = {
  title: "Blog",
  description: `Practical legal guides from ${siteConfig.fullName} on criminal defense, civil law, divorce, consumer, family law, and registration services in ${siteConfig.address.city}.`,
  alternates: {
    canonical: "/blog",
  },
};

const posts = [...blogPosts].sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
);

function practiceAreaTitle(slug: string) {
  return practiceAreas.find((area) => area.slug === slug)?.title ?? "";
}

export default function BlogPage() {
  return (
    <Section className="pt-32 md:pt-40">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-wide text-gold uppercase">Blog</p>
        <h1 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
          Practical legal guides for {siteConfig.address.city}
        </h1>
        <p className="mt-4 text-charcoal/70">
          Plain-English explainers on criminal, civil, consumer, and family
          law matters — written to help, not to sell.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
            <Card className="hover-glow h-full">
              <CardHeader className="gap-3">
                <p className="text-xs font-medium tracking-wide text-gold uppercase">
                  {practiceAreaTitle(post.practiceArea)}
                </p>
                <CardTitle className="text-lg leading-snug group-hover:text-gold">
                  {post.title}
                </CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto flex items-center justify-between text-sm">
                <time dateTime={post.publishedAt} className="text-charcoal/50">
                  {format(new Date(post.publishedAt), "d MMM yyyy")}
                </time>
                <span className="inline-flex items-center gap-1 font-medium text-navy group-hover:text-gold">
                  Read
                  <ArrowRight className="size-3.5" aria-hidden />
                </span>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}
