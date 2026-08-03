"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Bell,
  Calendar,
  ClipboardList,
  Download,
  FileUp,
  MessageSquare,
  Upload,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { DataTable, StatusBadge } from "@/components/portal/data-table";
import {
  parentAnnouncements,
  teacherClasses,
  teacherSchedule,
  teacherStudents,
} from "@/data/mock/portal";
import { exportCsv } from "@/lib/auth";

export default function TeacherPortalPage() {
  const [attendance, setAttendance] = useState<Record<string, string>>(
    Object.fromEntries(teacherStudents.map((s) => [s.id, s.attendance])),
  );

  const updateAttendance = (id: string, status: string) => {
    setAttendance((prev) => ({ ...prev, [id]: status }));
  };

  const handleDownloadReport = () => {
    const headers = ["Student", "Class", "Attendance", "Last Mark"];
    const rows = teacherStudents.map((s) => [
      s.name,
      s.class,
      attendance[s.id] ?? s.attendance,
      s.lastMark,
    ]);
    exportCsv("attendance-report.csv", headers, rows);
    toast.success("Attendance report downloaded.");
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-mles-green-dark md:text-3xl">
          Teacher Portal
        </h1>
        <p className="mt-1 text-mles-muted">
          Manage your classes, students and teaching resources.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {teacherClasses.map((c) => (
          <Card key={c.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-mles-green-dark">{c.course}</p>
                  <p className="text-sm text-mles-muted">{c.location}</p>
                  <p className="text-sm text-mles-muted">{c.day}, {c.time}</p>
                </div>
                <Badge variant="default">{c.students} students</Badge>
              </div>
              <p className="mt-3 text-xs text-mles-muted">
                Next: <span className="font-semibold text-mles-green">{c.nextClass}</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="students" className="space-y-6">
        <TabsList className="flex h-auto flex-wrap gap-1">
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="attendance">Mark Attendance</TabsTrigger>
          <TabsTrigger value="materials">Upload Materials</TabsTrigger>
          <TabsTrigger value="homework">Homework</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="marks">Assessment Marks</TabsTrigger>
          <TabsTrigger value="comments">Comments</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
        </TabsList>

        <TabsContent value="students">
          <Card className="p-5">
            <DataTable
              title="Student List"
              data={teacherStudents.map((s) => ({
                ...s,
                attendance: attendance[s.id] ?? s.attendance,
              }))}
              exportFilename="teacher-students.csv"
              columns={[
                { key: "name", header: "Name" },
                { key: "class", header: "Class" },
                {
                  key: "attendance",
                  header: "Today",
                  render: (row) => (
                    <StatusBadge
                      status={row.attendance}
                      variant={
                        row.attendance === "Present"
                          ? "success"
                          : row.attendance === "Absent"
                            ? "danger"
                            : "warning"
                      }
                    />
                  ),
                },
                { key: "lastMark", header: "Last Mark" },
              ]}
            />
          </Card>
        </TabsContent>

        <TabsContent value="attendance">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <ClipboardList className="h-4 w-4" />
                Mark Attendance — Today
              </CardTitle>
              <Button variant="outline" size="sm" onClick={handleDownloadReport}>
                <Download className="h-4 w-4" />
                Download Report
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {teacherStudents.map((s) => (
                <div
                  key={s.id}
                  className="flex flex-col gap-2 rounded-xl border border-mles-green/10 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-semibold text-mles-green-dark">{s.name}</p>
                    <p className="text-xs text-mles-muted">{s.class}</p>
                  </div>
                  <div className="flex gap-2">
                    {(["Present", "Absent", "Late"] as const).map((status) => (
                      <Button
                        key={status}
                        size="sm"
                        variant={attendance[s.id] === status ? "default" : "outline"}
                        onClick={() => updateAttendance(s.id, status)}
                      >
                        {status}
                      </Button>
                    ))}
                  </div>
                </div>
              ))}
              <Button
                className="mt-4"
                onClick={() => toast.success("Attendance saved for today.")}
              >
                Save Attendance
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="materials">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Upload className="h-4 w-4" />
                Upload Materials
              </CardTitle>
            </CardHeader>
            <CardContent className="max-w-md space-y-4">
              <div className="space-y-2">
                <Label htmlFor="material-title">Title</Label>
                <Input id="material-title" placeholder="Week 6 — Reading worksheet" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="material-class">Class</Label>
                <Input id="material-class" defaultValue="Primary Malayalam Level 1" />
              </div>
              <div className="flex items-center justify-center rounded-2xl border-2 border-dashed border-mles-green/20 bg-mles-cream/50 p-8">
                <div className="text-center">
                  <FileUp className="mx-auto h-8 w-8 text-mles-muted" />
                  <p className="mt-2 text-sm text-mles-muted">Drop PDF or audio files here</p>
                </div>
              </div>
              <Button onClick={() => toast.success("Material uploaded successfully.")}>
                Upload Material
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="homework">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Assign Homework</CardTitle>
            </CardHeader>
            <CardContent className="max-w-md space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hw-title">Assignment title</Label>
                <Input id="hw-title" placeholder="Write 10 family words in Malayalam" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hw-due">Due date</Label>
                <Input id="hw-due" type="date" defaultValue="2026-08-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hw-desc">Instructions</Label>
                <Textarea id="hw-desc" placeholder="Describe the homework task…" />
              </div>
              <Button onClick={() => toast.success("Homework assigned to class.")}>
                Assign to Class
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="announcements">
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Post Announcement</CardTitle>
              </CardHeader>
              <CardContent className="max-w-md space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ann-title">Title</Label>
                  <Input id="ann-title" placeholder="Class reminder for Sunday" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ann-body">Message</Label>
                  <Textarea id="ann-body" placeholder="Write your announcement…" />
                </div>
                <Button onClick={() => toast.success("Announcement posted.")}>
                  Post Announcement
                </Button>
              </CardContent>
            </Card>
            <div className="space-y-3">
              {parentAnnouncements.map((a) => (
                <Card key={a.id}>
                  <CardContent className="flex items-start gap-3 p-4">
                    <Bell className="mt-0.5 h-4 w-4 text-mles-gold" />
                    <div>
                      <p className="font-semibold text-mles-green-dark">{a.title}</p>
                      <p className="text-xs text-mles-muted">{a.date}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="marks">
          <Card className="p-5">
            <DataTable
              title="Assessment Marks"
              data={teacherStudents.map((s) => ({
                name: s.name,
                reading: s.lastMark,
                writing: s.lastMark === "A" ? "A-" : "B+",
                speaking: "A",
                term: "Term 2",
              }))}
              exportFilename="assessment-marks.csv"
              columns={[
                { key: "name", header: "Student" },
                { key: "reading", header: "Reading" },
                { key: "writing", header: "Writing" },
                { key: "speaking", header: "Speaking" },
                { key: "term", header: "Term" },
              ]}
            />
          </Card>
        </TabsContent>

        <TabsContent value="comments">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MessageSquare className="h-4 w-4" />
                Student Comments
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {teacherStudents.slice(0, 4).map((s) => (
                <div key={s.id} className="space-y-2 rounded-xl border border-mles-green/10 p-4">
                  <p className="font-semibold text-mles-green-dark">{s.name}</p>
                  <Textarea
                    placeholder={`Add progress comment for ${s.name}…`}
                    defaultValue={
                      s.lastMark === "A"
                        ? "Excellent participation and reading fluency."
                        : "Good effort — continue practising aksharam at home."
                    }
                  />
                </div>
              ))}
              <Button onClick={() => toast.success("Comments saved.")}>
                Save Comments
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Calendar className="h-4 w-4" />
                Weekly Schedule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {teacherSchedule.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-xl bg-mles-cream/60 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <Users className="h-4 w-4 text-mles-green" />
                    <div>
                      <p className="font-semibold text-mles-green-dark">{item.class}</p>
                      <p className="text-xs text-mles-muted">{item.location}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-semibold">{item.day}</p>
                    <p className="text-mles-muted">{item.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
