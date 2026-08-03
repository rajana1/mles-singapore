"use client";

import { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/layout/section-heading";
import { NewsCard } from "@/components/news/news-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getPublishedNews } from "@/data/mock";
import { images } from "@/config/images";
import type { NewsCategory } from "@/types";

const CATEGORIES: NewsCategory[] = [
  "MLES News",
  "Class Updates",
  "Event Announcements",
  "Student Achievements",
  "Malayalam Education News",
  "Community News",
  "Singapore Updates",
  "Kerala Cultural News",
];

function FeaturedSlider({
  articles,
}: {
  articles: ReturnType<typeof getPublishedNews>;
}) {
  const [index, setIndex] = useState(0);
  if (!articles.length) return null;
  const article = articles[index % articles.length];

  return (
    <div className="relative mb-10 overflow-hidden rounded-2xl shadow-lift">
      <div className="relative min-h-[280px] md:min-h-[360px]">
        <Image src={article.image} alt={article.title} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-mles-green-dark/90 via-mles-green-dark/70 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-mles-gold">
            {article.category}
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-2xl font-bold text-white md:text-4xl">
            {article.title}
          </h2>
          <p className="mt-2 max-w-xl text-white/85">{article.summary}</p>
          <Button asChild variant="gold" className="mt-4 w-fit">
            <Link href={`/news/${article.slug}`}>Read Article</Link>
          </Button>
        </div>
      </div>
      {articles.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous featured article"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-soft"
            onClick={() => setIndex((i) => (i - 1 + articles.length) % articles.length)}
          >
            <ChevronLeft className="h-5 w-5 text-mles-green" />
          </button>
          <button
            type="button"
            aria-label="Next featured article"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-soft"
            onClick={() => setIndex((i) => (i + 1) % articles.length)}
          >
            <ChevronRight className="h-5 w-5 text-mles-green" />
          </button>
        </>
      )}
    </div>
  );
}

function NewsContent() {
  const all = getPublishedNews();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [author, setAuthor] = useState("all");
  const [source, setSource] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const featured = useMemo(() => all.filter((a) => a.featured), [all]);

  const filtered = useMemo(() => {
    return all.filter((a) => {
      if (category !== "all" && a.category !== category) return false;
      if (author !== "all" && a.author !== author) return false;
      if (source === "internal" && a.isExternal) return false;
      if (source === "external" && !a.isExternal) return false;
      if (
        query &&
        !`${a.title} ${a.summary} ${a.category} ${a.author}`
          .toLowerCase()
          .includes(query.toLowerCase())
      )
        return false;
      return true;
    });
  }, [all, category, query, author, source]);

  const authors = useMemo(
    () => Array.from(new Set(all.map((a) => a.author))).sort(),
    [all],
  );

  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.singapore.merlion})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs items={[{ label: "News" }]} />
          <h1 className="font-display text-4xl font-bold">News & Updates</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Class updates, event announcements, achievements and community stories from MLES Singapore.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          <FeaturedSlider articles={featured.length ? featured : all.slice(0, 3)} />

          <Tabs value={category} onValueChange={setCategory}>
            <div className="mb-6 overflow-x-auto">
              <TabsList className="inline-flex w-max">
                <TabsTrigger value="all">All</TabsTrigger>
                {CATEGORIES.map((c) => (
                  <TabsTrigger key={c} value={c}>
                    {c}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <div className="mb-6 flex items-center justify-between gap-3">
              <SectionHeading
                title="Latest articles"
                description={`${filtered.length} article${filtered.length === 1 ? "" : "s"}`}
                className="mb-0"
              />
              <Button
                variant="outline"
                className="md:hidden"
                onClick={() => setFiltersOpen((v) => !v)}
              >
                Filters
              </Button>
            </div>

            <div
              className={`mb-8 grid gap-3 rounded-2xl border border-mles-green/10 bg-white p-4 shadow-soft md:grid-cols-4 ${filtersOpen ? "grid" : "hidden md:grid"}`}
            >
              <div className="md:col-span-2">
                <Label>Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mles-muted" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search news..."
                    className="pl-9"
                  />
                </div>
              </div>
              <div>
                <Label>Author</Label>
                <Select value={author} onValueChange={setAuthor}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All authors</SelectItem>
                    {authors.map((a) => (
                      <SelectItem key={a} value={a}>
                        {a}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Source</Label>
                <Select value={source} onValueChange={setSource}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All sources</SelectItem>
                    <SelectItem value="internal">MLES articles</SelectItem>
                    <SelectItem value="external">External links</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <TabsContent value={category}>
              {filtered.length === 0 ? (
                <p className="rounded-2xl bg-mles-cream p-8 text-center text-mles-muted">
                  No articles match your search. Try a different category or keyword.
                </p>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((article) => (
                    <NewsCard key={article.id} article={article} />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}

export default function NewsPage() {
  return (
    <Suspense fallback={<div className="container-mles py-20">Loading news...</div>}>
      <NewsContent />
    </Suspense>
  );
}
