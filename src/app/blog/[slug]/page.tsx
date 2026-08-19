import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";
import { blogPosts, type BlogBlock } from "@/lib/constants/blog-posts";
import { practiceAreas } from "@/lib/constants/practice-areas";
import { cn } from "@/lib/utils";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

function BlockRenderer({ block }: { block: BlogBlock }) {
  if (block.type === "heading") {
    return <h2 className="mt-8 text-xl font-semibold text-navy">{block.text}</h2>;
  }
  if (block.type === "list") {
    return (
      <ul className="mt-4 space-y-2">
        {block.items.map((item) => (
          <li key={item} className="flex items-start gap-2 leading-relaxed text-charcoal/80">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    );
  }
  return <p className="mt-4 leading-relaxed text-charcoal/80">{block.text}</p>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const relatedArea = practiceAreas.find((area) => area.slug === post.practiceArea);

  return (
    <Section className="pt-32 md:pt-40">
      <article className="mx-auto max-w-2xl">
        <Link
          href="/blog"
          className="text-sm font-medium text-charcoal/60 hover:text-navy"
        >
          &larr; All articles
        </Link>

        {relatedArea && (
          <p className="mt-6 text-sm font-semibold tracking-wide text-gold uppercase">
            {relatedArea.title}
          </p>
        )}
        <h1 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
          {post.title}
        </h1>
        <time dateTime={post.publishedAt} className="mt-3 block text-sm text-charcoal/50">
          {format(new Date(post.publishedAt), "d MMMM yyyy")}
        </time>

        <div className="mt-8">
          {post.body.map((block, index) => (
            <BlockRenderer key={index} block={block} />
          ))}
        </div>

        <p className="mt-10 text-sm text-charcoal/60">
          This article is for general information only and does not
          constitute legal advice or an advertisement, in accordance with the
          Bar Council of India Rules. Every case has its own facts — if this
          topic applies to your situation, it&rsquo;s worth getting advice
          specific to it.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/book-consultation"
            className={cn(buttonVariants({ variant: "gold", size: "lg" }), "h-12 px-8 text-base")}
          >
            Book a Consultation
          </Link>
          {relatedArea && (
            <Link
              href={`/practice-areas/${relatedArea.slug}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 px-8 text-base"
              )}
            >
              More on {relatedArea.title}
            </Link>
          )}
        </div>
      </article>
    </Section>
  );
}
