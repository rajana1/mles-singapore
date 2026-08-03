import Link from "next/link";
import Image from "next/image";
import { Monitor, MapPin, Heart, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroSlider } from "@/components/home/hero-slider";
import { ClassCard } from "@/components/classes/class-card";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { achievements } from "@/data/mock";
import { getUpcomingPublishedClasses } from "@/lib/classes-server";
import { getHomepageSectionMap } from "@/lib/homepage-server";

const childCourses = [
  {
    title: "Basic Malayalam for Children",
    text: "For children above 5 years. Emphasis on songs, culture and storytelling in simple Malayalam.",
    href: "/classes?audience=children&level=beginner",
  },
  {
    title: "Intermediate Malayalam for Children",
    text: "Read, write and converse in simple Malayalam. Pathway to Malayalam Mission certificate courses.",
    href: "/classes?audience=children&level=intermediate",
  },
];

const adultCourses = [
  {
    title: "Conversational Malayalam for Adults",
    text: "Beginner conversational course with English support for everyday listening and speaking.",
    href: "/classes?audience=adults",
  },
  {
    title: "Basic & Intermediate for Adults",
    text: "For adults who speak Malayalam and want to recognise, read and write confidently.",
    href: "/classes?audience=adults",
  },
];

export async function HomePage() {
  const [sections, upcomingClasses] = await Promise.all([
    getHomepageSectionMap(),
    getUpcomingPublishedClasses(new Date(), 3),
  ]);

  return (
    <>
      {sections.heroSlider ? <HeroSlider /> : null}

      {sections.classesHighlight ? (
        <section className="border-b border-mles-green/10 bg-white py-10 md:py-14">
          <div className="container-mles">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-mles-gold-dark">
                Malayalam Classes 2026
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-mles-green-dark md:text-4xl">
                Learn Malayalam with MLES Singapore
              </h2>
              <p className="mt-3 text-mles-muted">
                Online classes for children Mon–Fri 6:30–8:30pm and Sat–Sun 3:00–5:00pm.
                Basic classes at regional centres when enrolment is sufficient.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button asChild variant="gold" size="lg">
                  <Link href="/register">Register Now</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/classes">View Classes</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {sections.campusCentres ? (
        <section className="section-pad bg-mles-cream/40">
          <div className="container-mles grid gap-6 md:grid-cols-2">
            <Card className="overflow-hidden border-0 shadow-soft">
              <div className="relative h-40">
                <Image
                  src={images.education.onlineClass}
                  alt="Online Malayalam classes"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
                <div className="absolute inset-0 bg-mles-green-dark/55" />
                <div className="absolute inset-0 flex items-end p-5">
                  <div className="flex items-center gap-2 text-white">
                    <Monitor className="h-5 w-5 text-mles-gold" />
                    <h3 className="font-display text-2xl font-semibold">Main Campus — Online</h3>
                  </div>
                </div>
              </div>
              <CardContent className="space-y-3 p-5">
                <p className="text-sm text-mles-muted">
                  Basic Malayalam, Intermediate Malayalam, Malayalam Mission Certificate and
                  Diploma classes are conducted online.
                </p>
                <Link
                  href="/classes?format=online"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-mles-green hover:underline"
                >
                  Explore online classes <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-0 shadow-soft">
              <div className="relative h-40">
                <Image
                  src={images.singapore.marinaBaySands}
                  alt="Singapore regional centres"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
                <div className="absolute inset-0 bg-mles-green-dark/55" />
                <div className="absolute inset-0 flex items-end p-5">
                  <div className="flex items-center gap-2 text-white">
                    <MapPin className="h-5 w-5 text-mles-gold" />
                    <h3 className="font-display text-2xl font-semibold">Regional Centres</h3>
                  </div>
                </div>
              </div>
              <CardContent className="space-y-3 p-5">
                <p className="text-sm text-mles-muted">
                  Basic Malayalam at centres across Singapore when enough students enrol.
                  Currently many classes also run online for convenience.
                </p>
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-mles-green hover:underline"
                >
                  View centre locations <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      ) : null}

      {sections.coursesPathways ? (
        <section className="section-pad">
          <div className="container-mles">
            <div className="mb-8 max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-mles-green-dark">
                Malayalam Courses
              </h2>
              <p className="mt-2 text-mles-muted">
                Clear pathways for children and adults — from songs and storytelling to reading,
                writing and conversation.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="mb-4 font-display text-xl font-semibold text-mles-green">
                  Children Classes
                </h3>
                <div className="space-y-3">
                  {childCourses.map((c) => (
                    <Link
                      key={c.title}
                      href={c.href}
                      className="block rounded-2xl border border-mles-green/10 bg-white p-5 shadow-soft transition hover:border-mles-green/25 hover:shadow-lift"
                    >
                      <p className="font-semibold text-mles-green-dark">{c.title}</p>
                      <p className="mt-1 text-sm text-mles-muted">{c.text}</p>
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-4 font-display text-xl font-semibold text-mles-green">
                  Adult Classes
                </h3>
                <div className="space-y-3">
                  {adultCourses.map((c) => (
                    <Link
                      key={c.title}
                      href={c.href}
                      className="block rounded-2xl border border-mles-green/10 bg-white p-5 shadow-soft transition hover:border-mles-green/25 hover:shadow-lift"
                    >
                      <p className="font-semibold text-mles-green-dark">{c.title}</p>
                      <p className="mt-1 text-sm text-mles-muted">{c.text}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {sections.upcomingIntakes && upcomingClasses.length > 0 ? (
        <section className="section-pad bg-mles-green-light/35">
          <div className="container-mles">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-bold text-mles-green-dark">
                  Upcoming Intakes
                </h2>
                <p className="mt-1 text-mles-muted">Registration open for the next class cycle.</p>
              </div>
              <Button asChild variant="outline">
                <Link href="/classes">All classes</Link>
              </Button>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {upcomingClasses.map((item) => (
                <ClassCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {sections.membershipVolunteer ? (
        <section className="section-pad">
          <div className="container-mles grid gap-6 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl bg-mles-green p-8 text-white md:p-10">
              <Heart className="absolute right-6 top-6 h-16 w-16 text-white/10" />
              <h3 className="font-display text-2xl font-bold">Membership & Donations</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                MLES is run by volunteers dedicated to promoting Malayalam. Your membership and
                support help meet the costs of running classes and community programmes.
              </p>
              <Button asChild variant="gold" className="mt-6">
                <Link href="/membership">Become a member</Link>
              </Button>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-mles-green/10 bg-white p-8 shadow-soft md:p-10">
              <Users className="absolute right-6 top-6 h-16 w-16 text-mles-green/10" />
              <h3 className="font-display text-2xl font-bold text-mles-green-dark">
                Volunteering
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mles-muted">
                Volunteers are the backbone of what we do. We welcome teachers, assistants, event
                helpers and technology supporters.
              </p>
              <Button asChild className="mt-6">
                <Link href="/volunteer">Volunteer with us</Link>
              </Button>
            </div>
          </div>
        </section>
      ) : null}

      {sections.successStories ? (
        <section className="section-pad pattern-malayalam">
          <div className="container-mles">
            <h2 className="font-display text-3xl font-bold text-mles-green-dark">
              Malayalee Success Stories
            </h2>
            <p className="mt-2 max-w-2xl text-mles-muted">
              Celebrating learners and community members who keep Malayalam alive in Singapore.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {achievements.map((a) => (
                <Card key={a.id} className="border-0 shadow-soft">
                  <CardContent className="p-5">
                    <p className="text-xs font-semibold text-mles-gold-dark">{a.year}</p>
                    <p className="mt-2 font-display text-lg font-semibold text-mles-green-dark">
                      {a.title}
                    </p>
                    <p className="mt-1 text-sm font-medium">{a.studentName}</p>
                    <p className="mt-2 text-sm text-mles-muted">{a.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {sections.footerCta ? (
        <section className="relative overflow-hidden py-16">
          <Image
            src={images.singapore.merlion}
            alt="Singapore"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-mles-green-dark/85" />
          <div className="container-mles relative text-center text-white">
            <Image
              src="/brand/mles-logo.png"
              alt="MLES Singapore"
              width={88}
              height={88}
              className="mx-auto mb-4 h-20 w-20 rounded-full bg-white object-contain p-1.5"
            />
            <p className="font-display text-3xl font-bold md:text-4xl">{siteConfig.shortName}</p>
            <p className="mt-2 text-mles-gold">{siteConfig.tagline}</p>
            <p className="mt-1 font-display text-lg text-white/90">{siteConfig.taglineMl}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild variant="gold" size="lg">
                <Link href="/contact">Contact us</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Link href="/login">Member login</Link>
              </Button>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
