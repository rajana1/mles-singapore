import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { images } from "@/config/images";
import { committeeMembers, teachers } from "@/data/mock";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About MLES",
  description: "Learn about the Malayalam Language Education Society Singapore — vision, mission, history and team.",
};

const milestones = [
  { year: "Founding", text: "MLES Singapore established to promote Malayalam learning for local families." },
  { year: "Expansion", text: "Neighbourhood class hubs opened across North, East, West and Central Singapore." },
  { year: "Digital", text: "Online beginners classes and a learning resources hub launched for flexible access." },
  { year: "Community", text: "Annual competitions, Onam celebrations and student showcases became signature programmes." },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden py-16 md:py-24">
        <Image
          src={images.singapore.marinaBaySands}
          alt="Marina Bay Sands Singapore"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-mles-green-dark/80" />
        <div className="container-mles relative text-white">
          <Breadcrumbs items={[{ label: "About MLES" }]} />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mles-gold">About</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold md:text-5xl">
            {siteConfig.fullName}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">{siteConfig.tagline}</p>
          <p className="mt-2 font-display text-xl text-mles-gold">{siteConfig.taglineMl}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title="Introduction" />
            <p className="text-mles-muted leading-relaxed">
              The Malayalam Language Education Society Singapore (MLES) is a community education
              organisation dedicated to helping children and adults learn Malayalam, celebrate Kerala
              culture, and stay connected to their roots while thriving in Singapore.
            </p>
            <p className="mt-4 text-mles-muted leading-relaxed">
              Through weekend classes, holiday programmes, competitions, cultural events and digital
              learning resources, MLES provides a warm, structured and inclusive pathway for language
              and cultural education.
            </p>
          </div>
          <Card className="overflow-hidden">
            <div className="relative h-56">
              <Image src={images.education.community} alt="MLES community" fill className="object-cover" />
            </div>
            <CardContent className="p-5">
              <h3 className="font-display text-xl font-semibold text-mles-green-dark">
                Message from the President
              </h3>
              <p className="mt-2 text-sm italic text-mles-muted">
                “Language is a living bridge between generations. At MLES, we aspire to make Malayalam
                learning joyful, excellent and accessible for every Singapore family who wishes to
                keep that bridge strong.”
              </p>
              <p className="mt-3 text-sm font-semibold text-mles-green">
                — {committeeMembers[0].name}, {committeeMembers[0].role}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section-pad bg-mles-cream/50">
        <div className="container-mles grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-display text-xl font-semibold text-mles-green-dark">Vision</h3>
              <p className="mt-3 text-sm text-mles-muted">
                To be recognised as an educational organisation of excellence in promoting the
                teaching and learning of Malayalam in Singapore.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-display text-xl font-semibold text-mles-green-dark">Mission</h3>
              <p className="mt-3 text-sm text-mles-muted">
                To deliver high-quality Malayalam language programmes, nurture cultural pride, and
                build a supportive community of learners, teachers and volunteers.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-display text-xl font-semibold text-mles-green-dark">Objectives</h3>
              <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-mles-muted">
                <li>Teach speaking, reading and writing Malayalam</li>
                <li>Organise cultural and educational events</li>
                <li>Support teachers and parent engagement</li>
                <li>Share trusted learning resources</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          <SectionHeading title="Milestones" description="A journey of language, culture and community in Singapore." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m) => (
              <Card key={m.year}>
                <CardContent className="p-5">
                  <p className="text-sm font-semibold text-mles-gold-dark">{m.year}</p>
                  <p className="mt-2 text-sm text-mles-muted">{m.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-mles-green-light/30">
        <div className="container-mles">
          <SectionHeading title="Committee Members" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {committeeMembers.map((m) => (
              <Card key={m.id} className="overflow-hidden">
                <div className="relative h-40">
                  <Image src={m.image} alt={m.name} fill className="object-cover" />
                </div>
                <CardContent className="p-4">
                  <p className="font-semibold text-mles-green-dark">{m.name}</p>
                  <p className="text-xs text-mles-gold-dark">{m.role}</p>
                  <p className="mt-2 text-sm text-mles-muted">{m.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          <SectionHeading title="Our Teachers" description="Experienced educators dedicated to Malayalam learning excellence." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {teachers.map((t) => (
              <Card key={t.id} className="overflow-hidden">
                <div className="relative h-36">
                  <Image src={t.image} alt={t.name} fill className="object-cover" />
                </div>
                <CardContent className="p-3">
                  <p className="text-sm font-semibold text-mles-green-dark">{t.name}</p>
                  <p className="text-xs text-mles-muted">{t.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
