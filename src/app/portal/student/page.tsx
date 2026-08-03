"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Bell,
  BookOpen,
  Calendar,
  ClipboardCheck,
  FileUp,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/portal/data-table";
import {
  parentAnnouncements,
  studentClasses,
  studentHomework,
  studentMaterials,
  studentQuizzes,
} from "@/data/mock/portal";

export default function StudentPortalPage() {
  const [homeworkText, setHomeworkText] = useState("");

  const handleSubmitHomework = (title: string) => {
    if (!homeworkText.trim()) {
      toast.error("Please enter your homework response.");
      return;
    }
    toast.success(`Submitted: ${title}`);
    setHomeworkText("");
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-mles-green-dark md:text-3xl">
          Student Portal
        </h1>
        <p className="mt-1 text-mles-muted">
          Welcome back! Here are your classes, materials and assignments.
        </p>
      </div>

      <Tabs defaultValue="classes" className="space-y-6">
        <TabsList className="flex h-auto flex-wrap gap-1">
          <TabsTrigger value="classes">My Classes</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
          <TabsTrigger value="homework">Homework</TabsTrigger>
          <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
        </TabsList>

        <TabsContent value="classes">
          <div className="space-y-4">
            {studentClasses.map((c) => (
              <Card key={c.id}>
                <CardContent className="p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mles-green/10 text-mles-green">
                        <Calendar className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-mles-green-dark">{c.course}</p>
                        <p className="text-sm text-mles-muted">{c.location} · {c.teacher}</p>
                        <p className="text-sm text-mles-muted">{c.day}, {c.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-mles-muted">Next class</p>
                      <p className="font-semibold text-mles-green">{c.nextClass}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="materials">
          <div className="space-y-3">
            {studentMaterials.map((m) => (
              <Card key={m.id}>
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-4 w-4 text-mles-green" />
                    <div>
                      <p className="font-semibold text-mles-green-dark">{m.title}</p>
                      <p className="text-xs text-mles-muted">{m.type} · {m.uploaded}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Open</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="homework">
          <div className="space-y-4">
            {studentHomework.map((h) => (
              <Card key={h.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{h.title}</CardTitle>
                    <StatusBadge
                      status={h.status}
                      variant={h.status === "Submitted" ? "success" : "warning"}
                    />
                  </div>
                  <p className="text-xs text-mles-muted">Due: {h.due}</p>
                </CardHeader>
                <CardContent>
                  {h.status === "Submitted" ? (
                    <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                      {h.feedback || "Submitted successfully."}
                    </p>
                  ) : (
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label htmlFor={`hw-${h.id}`}>Your response</Label>
                        <Textarea
                          id={`hw-${h.id}`}
                          placeholder="Type your homework answer here…"
                          value={homeworkText}
                          onChange={(e) => setHomeworkText(e.target.value)}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={() => handleSubmitHomework(h.title)}>
                          <FileUp className="h-4 w-4" />
                          Submit
                        </Button>
                        <Button variant="outline">Attach file</Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="quizzes">
          <div className="space-y-3">
            {studentQuizzes.map((q) => (
              <Card key={q.id}>
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <ClipboardCheck className="h-4 w-4 text-mles-green" />
                    <div>
                      <p className="font-semibold text-mles-green-dark">{q.title}</p>
                      <p className="text-xs text-mles-muted">{q.questions} questions · {q.date}</p>
                    </div>
                  </div>
                  {q.score != null ? (
                    <Badge variant="gold" className="text-base px-3">
                      {q.score}/{q.questions}
                    </Badge>
                  ) : (
                    <Button size="sm">Start Quiz</Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="results">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Trophy className="h-4 w-4" />
                Term 2 Results
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { subject: "Reading", grade: "A", comment: "Excellent fluency" },
                { subject: "Writing", grade: "B+", comment: "Good progress on aksharam" },
                { subject: "Speaking", grade: "A-", comment: "Confident in class" },
              ].map((r) => (
                <div
                  key={r.subject}
                  className="flex items-center justify-between rounded-xl border border-mles-green/10 p-4"
                >
                  <div>
                    <p className="font-semibold text-mles-green-dark">{r.subject}</p>
                    <p className="text-xs text-mles-muted">{r.comment}</p>
                  </div>
                  <Badge variant="gold" className="text-lg px-3">{r.grade}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="announcements">
          <div className="space-y-3">
            {parentAnnouncements.map((a) => (
              <Card key={a.id}>
                <CardContent className="flex items-start gap-3 p-4">
                  <Bell className="mt-0.5 h-4 w-4 shrink-0 text-mles-gold" />
                  <div>
                    <p className="font-semibold text-mles-green-dark">{a.title}</p>
                    <p className="text-xs text-mles-muted">{a.date}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
