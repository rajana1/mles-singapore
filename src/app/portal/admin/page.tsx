"use client";

import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BookOpen,
  Calendar,
  ClipboardList,
  GraduationCap,
  Newspaper,
  Users,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable, StatusBadge } from "@/components/portal/data-table";
import { StatCard } from "@/components/portal/stat-card";
import { EventPhotoManager } from "@/components/admin/event-photo-manager";
import { EventManager } from "@/components/admin/event-manager";
import { SliderManager } from "@/components/admin/slider-manager";
import { ClassManager } from "@/components/admin/class-manager";
import { HomepageSectionManager } from "@/components/admin/homepage-section-manager";
import {
  courses,
  getPublishedNews,
  getUpcomingClasses,
  getUpcomingEvents,
  teachers,
  announcements,
  volunteerRoles,
} from "@/data/mock";
import {
  chartAttendanceTrends,
  chartCapacityUtilisation,
  chartEnrolmentByCourse,
  chartEventRegistrations,
  chartFeePayment,
  chartNewsEngagement,
  chartRegistrationTrends,
  chartStudentsByAge,
  chartStudentsByLocation,
  mockEnquiries,
  mockRegistrations,
  mockStudents,
  mockVolunteers,
} from "@/data/mock/portal";
import { formatSg } from "@/lib/date";

const CHART_GREEN = "#0b5cad";
const CHART_GOLD = "#3b9ae1";

function ChartCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="h-64">{children}</CardContent>
    </Card>
  );
}

export default function AdminPortalPage() {
  const upcomingClasses = getUpcomingClasses(undefined, 10);
  const upcomingEvents = getUpcomingEvents(undefined, 6);
  const publishedNews = getPublishedNews().slice(0, 8);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-mles-green-dark md:text-3xl">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-mles-muted">
          Overview of students, classes, events and site management.{" "}
          <Link href="/portal/admin/events" className="font-semibold text-mles-green underline">
            Manage events →
          </Link>{" "}
          <Link href="/portal/admin/classes" className="font-semibold text-mles-green underline">
            Manage classes →
          </Link>{" "}
          <Link href="/portal/admin/homepage" className="font-semibold text-mles-green underline">
            Homepage layout →
          </Link>{" "}
          <Link href="/portal/admin/photos" className="font-semibold text-mles-green underline">
            Event photos →
          </Link>{" "}
          <Link href="/portal/admin/slider" className="font-semibold text-mles-green underline">
            Homepage slider →
          </Link>
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Students" value={60} subtitle="Active enrolments" icon={Users} trend="+4 this month" />
        <StatCard title="Active Courses" value={courses.length} subtitle="Programmes offered" icon={BookOpen} />
        <StatCard title="Upcoming Classes" value={upcomingClasses.length} subtitle="Next term intakes" icon={Calendar} />
        <StatCard title="Upcoming Events" value={upcomingEvents.length} subtitle="Community programmes" icon={Calendar} />
        <StatCard title="Total Teachers" value={teachers.length} subtitle="Teaching staff" icon={GraduationCap} />
        <StatCard title="Pending Registrations" value={mockRegistrations.filter((r) => r.status === "Pending").length} subtitle="Awaiting review" icon={ClipboardList} />
        <StatCard title="Open Enquiries" value={mockEnquiries.filter((e) => e.status === "Open").length} subtitle="Contact form" icon={UserCheck} />
        <StatCard title="Published News" value={publishedNews.length} subtitle="Live articles" icon={Newspaper} />
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="flex h-auto flex-wrap gap-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="classes">Classes</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="news">News</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="slider">Slider</TabsTrigger>
          <TabsTrigger value="homepage">Homepage</TabsTrigger>
          <TabsTrigger value="gallery">Event Photos</TabsTrigger>
          <TabsTrigger value="registrations">Registrations</TabsTrigger>
          <TabsTrigger value="volunteers">Volunteers</TabsTrigger>
          <TabsTrigger value="enquiries">Enquiries</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard title="Enrolment by Course">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartEnrolmentByCourse}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8f5f1" />
                  <XAxis dataKey="course" tick={{ fontSize: 10 }} angle={-25} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="students" fill={CHART_GREEN} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Students by Age Group">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartStudentsByAge}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8f5f1" />
                  <XAxis dataKey="group" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill={CHART_GOLD} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Attendance Trends (%)">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartAttendanceTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8f5f1" />
                  <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                  <YAxis domain={[80, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="rate" stroke={CHART_GREEN} strokeWidth={2} dot={{ fill: CHART_GOLD }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Capacity Utilisation (%)">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartCapacityUtilisation} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8f5f1" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <YAxis dataKey="location" type="category" width={80} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="used" fill={CHART_GREEN} radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Registration Trends">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartRegistrationTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8f5f1" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill={CHART_GOLD} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Fee Payment Status">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartFeePayment} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    {chartFeePayment.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Students by Location">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartStudentsByLocation}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8f5f1" />
                  <XAxis dataKey="location" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="students" fill={CHART_GREEN} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Event Registrations">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartEventRegistrations}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8f5f1" />
                  <XAxis dataKey="event" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="registrations" fill={CHART_GOLD} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="News Engagement (Views)">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartNewsEngagement} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8f5f1" />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis dataKey="article" type="category" width={100} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="views" fill={CHART_GREEN} radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </TabsContent>

        <TabsContent value="students">
          <Card className="p-5">
            <DataTable
              title="Students"
              data={mockStudents}
              exportFilename="students.csv"
              columns={[
                { key: "id", header: "ID" },
                { key: "name", header: "Name" },
                { key: "age", header: "Age" },
                { key: "course", header: "Course" },
                { key: "location", header: "Location" },
                { key: "parent", header: "Parent" },
                {
                  key: "status",
                  header: "Status",
                  render: (row) => (
                    <StatusBadge
                      status={row.status}
                      variant={row.status === "Active" ? "success" : "warning"}
                    />
                  ),
                },
              ]}
            />
          </Card>
        </TabsContent>

        <TabsContent value="courses">
          <Card className="p-5">
            <DataTable
              title="Courses"
              data={courses.map((c) => ({
                name: c.name,
                level: c.levelLabel,
                ageGroup: c.ageGroup,
                format: c.format,
                fees: `$${c.fees}`,
                duration: c.duration,
              }))}
              exportFilename="courses.csv"
              columns={[
                { key: "name", header: "Course" },
                { key: "level", header: "Level" },
                { key: "ageGroup", header: "Age Group" },
                { key: "format", header: "Format" },
                { key: "fees", header: "Fees" },
                { key: "duration", header: "Duration" },
              ]}
            />
          </Card>
        </TabsContent>

        <TabsContent value="classes">
          <Card className="p-5">
            <ClassManager />
          </Card>
        </TabsContent>

        <TabsContent value="events">
          <Card className="p-5">
            <EventManager />
          </Card>
        </TabsContent>

        <TabsContent value="news">
          <Card className="p-5">
            <DataTable
              title="News Articles"
              data={publishedNews.map((n) => ({
                title: n.title,
                category: n.category,
                published: formatSg(n.publishedAt),
                status: n.status,
              }))}
              exportFilename="news.csv"
              columns={[
                { key: "title", header: "Title" },
                { key: "category", header: "Category" },
                { key: "published", header: "Published" },
                {
                  key: "status",
                  header: "Status",
                  render: (row) => <StatusBadge status={row.status} variant="success" />,
                },
              ]}
            />
          </Card>
        </TabsContent>

        <TabsContent value="announcements">
          <Card className="p-5">
            <DataTable
              title="Announcements"
              data={announcements.map((a) => ({
                text: a.text,
                priority: String(a.priority),
                active: a.active ? "Active" : "Inactive",
                start: formatSg(a.startDate),
                end: formatSg(a.endDate),
              }))}
              exportFilename="announcements.csv"
              columns={[
                { key: "text", header: "Announcement" },
                { key: "priority", header: "Priority" },
                {
                  key: "active",
                  header: "Status",
                  render: (row) => (
                    <StatusBadge
                      status={row.active}
                      variant={row.active === "Active" ? "success" : "muted"}
                    />
                  ),
                },
                { key: "start", header: "Start" },
                { key: "end", header: "End" },
              ]}
            />
          </Card>
        </TabsContent>

        <TabsContent value="slider">
          <Card className="p-5">
            <SliderManager />
          </Card>
        </TabsContent>

        <TabsContent value="homepage">
          <Card className="p-5">
            <HomepageSectionManager />
          </Card>
        </TabsContent>

        <TabsContent value="gallery">
          <Card className="p-5">
            <EventPhotoManager />
          </Card>
        </TabsContent>

        <TabsContent value="registrations">
          <Card className="p-5">
            <DataTable
              title="Registrations"
              data={mockRegistrations}
              exportFilename="registrations.csv"
              columns={[
                { key: "id", header: "Ref" },
                { key: "student", header: "Student" },
                { key: "course", header: "Course" },
                { key: "location", header: "Location" },
                { key: "date", header: "Submitted" },
                {
                  key: "status",
                  header: "Status",
                  render: (row) => (
                    <StatusBadge
                      status={row.status}
                      variant={
                        row.status === "Approved"
                          ? "success"
                          : row.status === "Pending"
                            ? "warning"
                            : "info"
                      }
                    />
                  ),
                },
              ]}
            />
          </Card>
        </TabsContent>

        <TabsContent value="volunteers">
          <Card className="p-5">
            <DataTable
              title="Volunteers"
              data={[
                ...mockVolunteers,
                ...volunteerRoles.slice(0, 3).map((v, i) => ({
                  id: `VR${i}`,
                  name: "—",
                  role: v.title,
                  status: "Role listing",
                  hours: 0,
                })),
              ]}
              exportFilename="volunteers.csv"
              columns={[
                { key: "id", header: "ID" },
                { key: "name", header: "Name" },
                { key: "role", header: "Role" },
                {
                  key: "status",
                  header: "Status",
                  render: (row) => (
                    <StatusBadge
                      status={row.status}
                      variant={row.status === "Active" ? "success" : "warning"}
                    />
                  ),
                },
                { key: "hours", header: "Hours" },
              ]}
            />
          </Card>
        </TabsContent>

        <TabsContent value="enquiries">
          <Card className="p-5">
            <DataTable
              title="Enquiries"
              data={mockEnquiries}
              exportFilename="enquiries.csv"
              columns={[
                { key: "id", header: "Ref" },
                { key: "name", header: "Name" },
                { key: "subject", header: "Subject" },
                { key: "channel", header: "Channel" },
                { key: "date", header: "Date" },
                {
                  key: "status",
                  header: "Status",
                  render: (row) => (
                    <StatusBadge
                      status={row.status}
                      variant={
                        row.status === "Resolved"
                          ? "success"
                          : row.status === "Open"
                            ? "warning"
                            : "info"
                      }
                    />
                  ),
                },
              ]}
            />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
