"use client";

import { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import { Volume2, BookOpen } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/layout/section-heading";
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
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { alphabetLetters, learningResources } from "@/data/mock";
import { images } from "@/config/images";
import type { AlphabetLetter, ProficiencyLevel } from "@/types";

function speakMalayalam(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ml-IN";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

function AlphabetExplorer() {
  const [selected, setSelected] = useState<AlphabetLetter>(alphabetLetters[0]);

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-6">
        <SectionHeading
          title="Malayalam Alphabet Explorer"
          description="Click a letter to hear pronunciation, see an example word and its English meaning."
          className="mb-6"
        />
        <div className="flex flex-wrap gap-2">
          {alphabetLetters.map((letter) => (
            <button
              key={letter.letter}
              type="button"
              onClick={() => setSelected(letter)}
              className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl font-semibold transition ${
                selected.letter === letter.letter
                  ? "bg-mles-green text-white shadow-soft"
                  : "bg-mles-cream text-mles-green-dark hover:bg-mles-green-light"
              }`}
            >
              {letter.letter}
            </button>
          ))}
        </div>
        <div className="mt-8 rounded-2xl bg-mles-green-light/50 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-display text-6xl font-bold text-mles-green-dark">
                {selected.letter}
              </p>
              <p className="mt-2 text-lg text-mles-muted">
                Transliteration: <strong>{selected.transliteration}</strong>
              </p>
              <p className="mt-1 text-sm text-mles-muted">{selected.audioHint}</p>
            </div>
            <Button
              variant="gold"
              onClick={() => speakMalayalam(selected.exampleWord)}
              type="button"
            >
              <Volume2 className="mr-2 h-4 w-4" /> Play Audio
            </Button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-4 shadow-soft">
              <p className="text-sm text-mles-muted">Example word</p>
              <p className="font-display text-2xl font-semibold text-mles-green-dark">
                {selected.exampleWord}
              </p>
            </div>
            <div className="rounded-xl bg-white p-4 shadow-soft">
              <p className="text-sm text-mles-muted">English meaning</p>
              <p className="text-xl font-semibold text-mles-green-dark">
                {selected.englishMeaning}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ResourcesContent() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [level, setLevel] = useState("all");
  const [ageGroup, setAgeGroup] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    return learningResources.filter((r) => {
      if (type !== "all" && r.type !== type) return false;
      if (level !== "all" && r.level !== level) return false;
      if (ageGroup !== "all" && !r.ageGroup.toLowerCase().includes(ageGroup.toLowerCase()))
        return false;
      if (
        query &&
        !`${r.title} ${r.description} ${r.type}`
          .toLowerCase()
          .includes(query.toLowerCase())
      )
        return false;
      return true;
    });
  }, [query, type, level, ageGroup]);

  const types = useMemo(
    () => Array.from(new Set(learningResources.map((r) => r.type))).sort(),
    [],
  );

  const levels: ProficiencyLevel[] = [
    "pre-primary",
    "beginner",
    "elementary",
    "intermediate",
    "advanced",
    "conversational",
  ];

  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.education.books})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs items={[{ label: "Learning Resources" }]} />
          <h1 className="font-display text-4xl font-bold">Learning Hub</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Interactive tools, worksheets, stories and vocabulary to support Malayalam learning at home.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          <AlphabetExplorer />

          <div className="mt-12 flex items-center justify-between gap-3">
            <SectionHeading
              title="Resource library"
              description={`${filtered.length} resource${filtered.length === 1 ? "" : "s"}`}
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
            className={`mb-8 mt-6 grid gap-3 rounded-2xl border border-mles-green/10 bg-white p-4 shadow-soft md:grid-cols-4 ${filtersOpen ? "grid" : "hidden md:grid"}`}
          >
            <div>
              <Label>Search</Label>
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Title or topic"
              />
            </div>
            <div>
              <Label>Type</Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All types</SelectItem>
                  {types.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Level</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All levels</SelectItem>
                  {levels.map((l) => (
                    <SelectItem key={l} value={l}>
                      {l.charAt(0).toUpperCase() + l.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Age group</Label>
              <Select value={ageGroup} onValueChange={setAgeGroup}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All ages</SelectItem>
                  <SelectItem value="4">4–6 years</SelectItem>
                  <SelectItem value="6">6–10 years</SelectItem>
                  <SelectItem value="8">8+ years</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="rounded-2xl bg-mles-cream p-8 text-center text-mles-muted">
              No resources match your filters.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((r) => (
                <Card key={r.id} className="overflow-hidden transition hover:shadow-lift">
                  <div className="relative h-40">
                    <Image src={r.image} alt={r.title} fill className="object-cover" />
                    {r.featured && (
                      <Badge variant="gold" className="absolute left-3 top-3">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-5">
                    <Badge variant="muted" className="mb-2">
                      {r.type}
                    </Badge>
                    <h3 className="font-display text-lg font-semibold text-mles-green-dark">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-sm text-mles-muted line-clamp-2">{r.description}</p>
                    <p className="mt-2 text-xs text-mles-muted">
                      {r.ageGroup} · {r.level}
                    </p>
                    <Button variant="outline" className="mt-4 w-full" disabled={!r.url}>
                      <BookOpen className="mr-2 h-4 w-4" />
                      {r.url ? "Open Resource" : "Coming Soon"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <Suspense fallback={<div className="container-mles py-20">Loading resources...</div>}>
      <ResourcesContent />
    </Suspense>
  );
}
