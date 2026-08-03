"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BookOpen, Calendar, GraduationCap, Newspaper, Search } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/layout/section-heading";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { searchSite } from "@/data/mock";
import { images } from "@/config/images";
import { useState } from "react";

function SearchContent() {
  const params = useSearchParams();
  const initialQuery = params.get("q") || "";
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => searchSite(query), [query]);
  const total =
    results.classes.length +
    results.events.length +
    results.news.length +
    results.resources.length;

  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.singapore.sentosa})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs items={[{ label: "Search" }]} />
          <h1 className="font-display text-4xl font-bold">Search MLES</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Find classes, events, news articles and learning resources.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          <div className="relative mx-auto mb-10 max-w-2xl">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-mles-muted" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search classes, events, news, resources..."
              className="h-14 rounded-2xl pl-12 text-lg shadow-soft"
              autoFocus
            />
          </div>

          {query.trim() ? (
            <>
              <SectionHeading
                title="Search results"
                description={`${total} result${total === 1 ? "" : "s"} for "${query}"`}
                className="mb-8"
              />

              {total === 0 ? (
                <p className="rounded-2xl bg-mles-cream p-8 text-center text-mles-muted">
                  No results found. Try different keywords such as &quot;beginner&quot;,
                  &quot;Tampines&quot; or &quot;competition&quot;.
                </p>
              ) : (
                <div className="space-y-10">
                  {results.classes.length > 0 && (
                    <div>
                      <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-mles-green-dark">
                        <GraduationCap className="h-5 w-5" /> Classes ({results.classes.length})
                      </h2>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {results.classes.map((c) => (
                          <Link key={c.id} href={`/classes/${c.slug}`}>
                            <Card className="transition hover:shadow-lift">
                              <CardContent className="p-4">
                                <Badge variant="gold" className="mb-2">
                                  Class
                                </Badge>
                                <p className="font-semibold text-mles-green-dark">{c.courseName}</p>
                                <p className="text-sm text-mles-muted">{c.locationName}</p>
                              </CardContent>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.events.length > 0 && (
                    <div>
                      <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-mles-green-dark">
                        <Calendar className="h-5 w-5" /> Events ({results.events.length})
                      </h2>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {results.events.map((e) => (
                          <Link key={e.id} href={`/events/${e.slug}`}>
                            <Card className="transition hover:shadow-lift">
                              <CardContent className="p-4">
                                <Badge variant="gold" className="mb-2">
                                  {e.category}
                                </Badge>
                                <p className="font-semibold text-mles-green-dark">{e.title}</p>
                                <p className="text-sm text-mles-muted">{e.venue}</p>
                              </CardContent>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.news.length > 0 && (
                    <div>
                      <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-mles-green-dark">
                        <Newspaper className="h-5 w-5" /> News ({results.news.length})
                      </h2>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {results.news.map((n) => (
                          <Link key={n.id} href={`/news/${n.slug}`}>
                            <Card className="transition hover:shadow-lift">
                              <CardContent className="p-4">
                                <Badge variant="gold" className="mb-2">
                                  {n.category}
                                </Badge>
                                <p className="font-semibold text-mles-green-dark">{n.title}</p>
                                <p className="text-sm text-mles-muted line-clamp-2">{n.summary}</p>
                              </CardContent>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.resources.length > 0 && (
                    <div>
                      <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-mles-green-dark">
                        <BookOpen className="h-5 w-5" /> Resources ({results.resources.length})
                      </h2>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {results.resources.map((r) => (
                          <Link key={r.id} href="/resources">
                            <Card className="transition hover:shadow-lift">
                              <CardContent className="p-4">
                                <Badge variant="gold" className="mb-2">
                                  {r.type}
                                </Badge>
                                <p className="font-semibold text-mles-green-dark">{r.title}</p>
                                <p className="text-sm text-mles-muted line-clamp-2">
                                  {r.description}
                                </p>
                              </CardContent>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <p className="text-center text-mles-muted">
              Enter a search term to find classes, events, news and resources.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container-mles py-20">Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
