"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  CreditCard,
  FileText,
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/portal/data-table";
import {
  parentAnnouncements,
  parentChildren,
  parentHomework,
  parentMaterials,
  parentPayments,
  parentResults,
} from "@/data/mock/portal";
import { formatCurrency } from "@/lib/utils";

export default function ParentPortalPage() {
  const [selectedChild, setSelectedChild] = useState(parentChildren[0].id);
  const child = parentChildren.find((c) => c.id === selectedChild)!;

  const handleContactUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("Contact details updated successfully.");
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-mles-green-dark md:text-3xl">
          Parent Portal
        </h1>
        <p className="mt-1 text-mles-muted">
          Manage your children&apos;s Malayalam learning journey.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <User className="h-4 w-4" />
            Select Child Profile
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {parentChildren.map((c) => (
              <Button
                key={c.id}
                variant={selectedChild === c.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedChild(c.id)}
              >
                {c.name}
                <Badge variant="muted" className="ml-2">
                  {c.age} yrs
                </Badge>
              </Button>
            ))}
          </div>
          <div className="mt-4 grid gap-3 rounded-xl bg-mles-cream/60 p-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs text-mles-muted">Course</p>
              <p className="text-sm font-semibold text-mles-green-dark">{child.course}</p>
            </div>
            <div>
              <p className="text-xs text-mles-muted">Schedule</p>
              <p className="text-sm font-semibold text-mles-green-dark">
                {child.classDay}, {child.classTime}
              </p>
            </div>
            <div>
              <p className="text-xs text-mles-muted">Location</p>
              <p className="text-sm font-semibold text-mles-green-dark">{child.location}</p>
            </div>
            <div>
              <p className="text-xs text-mles-muted">Attendance</p>
              <p className="text-sm font-semibold text-emerald-600">{child.attendance}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="schedule" className="space-y-6">
        <TabsList className="flex h-auto flex-wrap gap-1">
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
          <TabsTrigger value="homework">Homework</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="contact">Update Contact</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Calendar className="h-4 w-4" />
                Class Schedule — {child.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-mles-green/10 p-4">
                  <div>
                    <p className="font-semibold text-mles-green-dark">{child.course}</p>
                    <p className="text-sm text-mles-muted">{child.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{child.classDay}</p>
                    <p className="text-sm text-mles-muted">{child.classTime}</p>
                  </div>
                </div>
                <p className="text-sm text-mles-muted">
                  Teacher: <span className="font-semibold text-mles-green-dark">{child.teacher}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Attendance Record</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 font-display text-xl font-bold text-emerald-700">
                  {child.attendance}%
                </div>
                <div>
                  <p className="font-semibold text-mles-green-dark">Term attendance rate</p>
                  <p className="text-sm text-mles-muted">Based on last 8 sessions</p>
                </div>
              </div>
              <div className="space-y-2">
                {["3 Aug", "27 Jul", "20 Jul", "13 Jul", "6 Jul"].map((date, i) => (
                  <div
                    key={date}
                    className="flex items-center justify-between rounded-lg bg-mles-cream/50 px-4 py-2"
                  >
                    <span className="text-sm">{date} 2026</span>
                    <StatusBadge
                      status={i === 1 ? "Absent" : "Present"}
                      variant={i === 1 ? "danger" : "success"}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="announcements">
          <div className="space-y-3">
            {parentAnnouncements.map((a) => (
              <Card key={a.id}>
                <CardContent className="flex items-start gap-3 p-4">
                  <Bell className="mt-0.5 h-4 w-4 shrink-0 text-mles-gold" />
                  <div className="flex-1">
                    <p className="font-semibold text-mles-green-dark">{a.title}</p>
                    <p className="text-xs text-mles-muted">{a.date}</p>
                  </div>
                  <Badge variant={a.priority === "High" ? "accent" : "default"}>
                    {a.priority}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="materials">
          <div className="space-y-3">
            {parentMaterials.map((m) => (
              <Card key={m.id}>
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-4 w-4 text-mles-green" />
                    <div>
                      <p className="font-semibold text-mles-green-dark">{m.title}</p>
                      <p className="text-xs text-mles-muted">{m.date}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Download</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="homework">
          <div className="space-y-3">
            {parentHomework
              .filter((h) => h.child === child.name.split(" ")[0])
              .concat(parentHomework.filter((h) => h.child !== child.name.split(" ")[0]))
              .slice(0, 3)
              .map((h) => (
                <Card key={h.id}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <p className="font-semibold text-mles-green-dark">{h.title}</p>
                      <p className="text-xs text-mles-muted">Due: {h.due} · {h.child}</p>
                    </div>
                    <StatusBadge
                      status={h.status}
                      variant={h.status === "Submitted" ? "success" : "warning"}
                    />
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="results">
          <div className="space-y-3">
            {parentResults
              .filter((r) => r.child === child.name.split(" ")[0])
              .map((r) => (
                <Card key={r.id}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <p className="font-semibold text-mles-green-dark">{r.subject}</p>
                      <p className="text-xs text-mles-muted">{r.term}</p>
                    </div>
                    <Badge variant="gold" className="text-lg px-3 py-1">
                      {r.grade}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="certificates">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <Award className="mb-3 h-10 w-10 text-mles-gold" />
                <p className="font-semibold text-mles-green-dark">Term 2 Completion</p>
                <p className="text-sm text-mles-muted">{child.name} · 2026</p>
                <Button variant="outline" size="sm" className="mt-4">
                  <FileText className="h-4 w-4" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <CheckCircle2 className="mb-3 h-10 w-10 text-emerald-600" />
                <p className="font-semibold text-mles-green-dark">Reading Milestone</p>
                <p className="text-sm text-mles-muted">{child.name} · Aksharam Set 1</p>
                <Button variant="outline" size="sm" className="mt-4">
                  <FileText className="h-4 w-4" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="payments">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CreditCard className="h-4 w-4" />
                Payment History
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {parentPayments.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-mles-green/10 p-4"
                >
                  <div>
                    <p className="font-semibold text-mles-green-dark">{p.description}</p>
                    <p className="text-xs text-mles-muted">{p.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatCurrency(p.amount)}</p>
                    <StatusBadge status={p.status} variant="success" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Update Contact Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleContactUpdate} className="max-w-md space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="parent-name">Parent Name</Label>
                  <Input id="parent-name" defaultValue="Priya Nair" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parent-email">Email</Label>
                  <Input id="parent-email" type="email" defaultValue="parent@mles.sg" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parent-phone">Phone</Label>
                  <Input id="parent-phone" defaultValue="+65 9123 4567" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parent-address">Address</Label>
                  <Textarea id="parent-address" defaultValue="Blk 123, Tampines Street 11, Singapore 521123" />
                </div>
                <Button type="submit">Save Changes</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
