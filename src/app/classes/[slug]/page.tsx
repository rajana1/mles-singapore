import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { courses, getCourseBySlug } from "@/data/mock";
import { getClassBySlugFromStore } from "@/lib/classes-server";
import { formatSg } from "@/lib/date";
import { canRegisterForClass, getClassStatuses, statusBadgeVariant } from "@/lib/statuses";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const classItem = await getClassBySlugFromStore(slug);
  const course = getCourseBySlug(slug) || courses.find((c) => c.id === classItem?.courseId);
  return {
    title: classItem?.courseName || course?.name || "Class",
    description: classItem?.shortDescription || course?.shortDescription,
  };
}

export default async function ClassDetailPage({ params }: Props) {
  const { slug } = await params;
  const classItem = await getClassBySlugFromStore(slug);
  const course =
    getCourseBySlug(slug) ||
    (classItem ? courses.find((c) => c.id === classItem.courseId) : undefined);

  if (!classItem && !course) notFound();

  const item = classItem;
  const statuses = item ? getClassStatuses(item) : [];
  const canRegister = item ? canRegisterForClass(item) : true;

  return (
    <div className="section-pad">
      <div className="container-mles">
        <Breadcrumbs
          items={[
            { label: "Malayalam Classes", href: "/classes" },
            { label: item?.courseName || course!.name },
          ]}
        />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl">
            <Image
              src={item?.image || course!.image}
              alt={item?.courseName || course!.name}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              {statuses.map((s) => (
                <Badge key={s} variant={statusBadgeVariant(s)}>
                  {s}
                </Badge>
              ))}
            </div>
            <h1 className="font-display text-4xl font-bold text-mles-green-dark">
              {item?.courseName || course!.name}
            </h1>
            <p className="mt-3 text-mles-muted">
              {item?.shortDescription || course!.shortDescription}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <Card>
                <CardContent className="p-3">
                  <p className="text-mles-muted">Age group</p>
                  <p className="font-semibold">{item?.ageGroup || course!.ageGroup}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-3">
                  <p className="text-mles-muted">Level</p>
                  <p className="font-semibold">{item?.levelLabel || course!.levelLabel}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-3">
                  <p className="text-mles-muted">Format</p>
                  <p className="font-semibold capitalize">{item?.format || course!.format}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-3">
                  <p className="text-mles-muted">Duration</p>
                  <p className="font-semibold">{item?.duration || course!.duration}</p>
                </CardContent>
              </Card>
              {item && (
                <>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-mles-muted">Schedule</p>
                      <p className="font-semibold">
                        {item.classDay} · {item.classTime}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-mles-muted">Starts</p>
                      <p className="font-semibold">{formatSg(item.startDate)}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-mles-muted">Location</p>
                      <p className="font-semibold">{item.locationName}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-mles-muted">Nearest MRT</p>
                      <p className="font-semibold">{item.nearestMrt}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-mles-muted">Teacher</p>
                      <p className="font-semibold">{item.teacherName}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-mles-muted">Fees</p>
                      <p className="font-semibold">{formatCurrency(item.fees)}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-mles-muted">Seats</p>
                      <p className="font-semibold">
                        {item.availableSeats} / {item.totalSeats}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-mles-muted">Deadline</p>
                      <p className="font-semibold">{formatSg(item.registrationDeadline)}</p>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
            <Button asChild size="lg" variant="gold" className="mt-6" disabled={!canRegister}>
              <Link href={`/register?type=class${item ? `&class=${item.slug}` : ""}`}>
                Register Now
              </Link>
            </Button>
          </div>
        </div>

        {course && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Card>
              <CardContent className="p-6">
                <h2 className="font-display text-2xl font-semibold text-mles-green-dark">
                  Course description
                </h2>
                <p className="mt-3 text-mles-muted">{course.description}</p>
                <h3 className="mt-6 font-semibold text-mles-green-dark">Learning outcomes</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-mles-muted">
                  {course.learningOutcomes.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h2 className="font-display text-2xl font-semibold text-mles-green-dark">
                  Course outline
                </h2>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-mles-muted">
                  {course.outline.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
