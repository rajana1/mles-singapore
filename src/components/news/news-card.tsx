import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatSg } from "@/lib/date";
import type { NewsArticle } from "@/types";

export function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition hover:shadow-lift">
      <div className="relative h-44">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          sizes="(max-width:768px) 100vw, 33vw"
        />
        <div className="absolute left-3 top-3 flex gap-1">
          <Badge variant="gold">{article.category}</Badge>
          {article.featured && <Badge variant="accent">Featured</Badge>}
          {article.isExternal && <Badge variant="info">External</Badge>}
        </div>
      </div>
      <CardHeader>
        <CardTitle className="line-clamp-2 text-lg">{article.title}</CardTitle>
        <p className="text-sm text-mles-muted line-clamp-3">{article.summary}</p>
      </CardHeader>
      <CardContent className="mt-auto space-y-3">
        <p className="text-xs text-mles-muted">
          {formatSg(article.publishedAt)} · {article.author}
          {article.isExternal && article.sourceName ? ` · ${article.sourceName}` : ""}
        </p>
        {article.isExternal && article.sourceUrl ? (
          <Button asChild variant="outline" className="w-full">
            <a href={article.sourceUrl} target="_blank" rel="noreferrer">
              Read External Article
            </a>
          </Button>
        ) : (
          <Button asChild variant="outline" className="w-full">
            <Link href={`/news/${article.slug}`}>Read More</Link>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
