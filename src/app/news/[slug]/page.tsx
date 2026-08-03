import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getNewsBySlug, newsArticles } from "@/data/mock";
import { formatSg } from "@/lib/date";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return newsArticles
    .filter((n) => n.status === "published" && !n.isExternal)
    .map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  return {
    title: article?.title || "News",
    description: article?.summary,
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article || article.status !== "published") notFound();

  if (article.isExternal && article.sourceUrl) {
    return (
      <div className="section-pad">
        <div className="container-mles max-w-3xl">
          <Breadcrumbs
            items={[
              { label: "News", href: "/news" },
              { label: article.title },
            ]}
          />
          <Card>
            <CardContent className="p-8 text-center">
              <Badge variant="info" className="mb-4">
                External Article
              </Badge>
              <h1 className="font-display text-3xl font-bold text-mles-green-dark">
                {article.title}
              </h1>
              <p className="mt-4 text-mles-muted">{article.summary}</p>
              <p className="mt-2 text-sm text-mles-muted">
                Source: {article.sourceName} · {formatSg(article.publishedAt)}
              </p>
              <Button asChild variant="gold" className="mt-6">
                <a href={article.sourceUrl} target="_blank" rel="noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Read on {article.sourceName || "Source Website"}
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="relative overflow-hidden py-16">
        <Image src={article.image} alt={article.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-mles-green-dark/75" />
        <div className="container-mles relative max-w-4xl text-white">
          <Breadcrumbs
            items={[
              { label: "News", href: "/news" },
              { label: article.title },
            ]}
          />
          <Badge variant="gold" className="mb-3">
            {article.category}
          </Badge>
          <h1 className="font-display text-4xl font-bold md:text-5xl">{article.title}</h1>
          <p className="mt-4 text-white/85">
            {formatSg(article.publishedAt)} · {article.author}
            {article.views ? ` · ${article.views} views` : ""}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles max-w-3xl">
          <p className="text-lg font-medium text-mles-green-dark">{article.summary}</p>
          <div className="prose-mles mt-8 space-y-4">
            {article.content.split("\n\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="mt-10 flex gap-3">
            <Button asChild variant="outline">
              <Link href="/news">Back to News</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
