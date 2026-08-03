"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  BookOpen,
  Calendar,
  Camera,
  HeartHandshake,
  Laptop,
  PenTool,
  Users,
  CheckCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { volunteerRoles } from "@/data/mock";
import { images } from "@/config/images";
import { generateReference } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Users,
  Calendar,
  PenTool,
  Camera,
  Laptop,
  HeartHandshake,
};

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(8, "Phone number is required"),
  roleId: z.string().min(1, "Please select a role"),
  experience: z.string().min(10, "Please describe your experience"),
  availability: z.string().min(3, "Availability is required"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

function saveRegistration(data: FormData & { reference: string; type: string }) {
  const key = "mles-registrations";
  const existing = JSON.parse(localStorage.getItem(key) || "[]");
  existing.push({ ...data, submittedAt: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(existing));
}

export default function VolunteerPage() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const roleId = watch("roleId");

  const onSubmit = (data: FormData) => {
    const reference = generateReference("VOL");
    saveRegistration({ ...data, reference, type: "volunteer" });
    toast.success("Volunteer application submitted!", {
      description: `Reference: ${reference}`,
    });
  };

  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.singapore.marinaBayNight})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs items={[{ label: "Volunteer" }]} />
          <h1 className="font-display text-4xl font-bold">Volunteer With MLES</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Share your time and talents to support Malayalam education and cultural programmes in
            Singapore.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          <SectionHeading
            title="Volunteer roles"
            description="Choose a role that matches your skills and availability."
          />
          <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {volunteerRoles.map((role) => {
              const Icon = iconMap[role.icon] || HeartHandshake;
              return (
                <Card key={role.id} className="transition hover:shadow-lift">
                  <CardContent className="p-5">
                    <Icon className="h-8 w-8 text-mles-gold" />
                    <h3 className="mt-3 font-display text-lg font-semibold text-mles-green-dark">
                      {role.title}
                    </h3>
                    <p className="mt-2 text-sm text-mles-muted">{role.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mx-auto max-w-2xl">
            <Card>
              <CardContent className="p-6">
                <SectionHeading title="Volunteer application" className="mb-6" />
                {isSubmitSuccessful ? (
                  <div className="rounded-2xl bg-mles-green-light p-6 text-center">
                    <CheckCircle className="mx-auto h-12 w-12 text-mles-green" />
                    <p className="mt-4 font-semibold text-mles-green-dark">Thank you!</p>
                    <p className="mt-2 text-sm text-mles-muted">
                      Our volunteer coordinator will be in touch within 7 working days.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <Label htmlFor="fullName">Full name</Label>
                      <Input id="fullName" {...register("fullName")} />
                      {errors.fullName && (
                        <p className="mt-1 text-sm text-mles-red">{errors.fullName.message}</p>
                      )}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" {...register("email")} />
                        {errors.email && (
                          <p className="mt-1 text-sm text-mles-red">{errors.email.message}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" {...register("phone")} />
                        {errors.phone && (
                          <p className="mt-1 text-sm text-mles-red">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label>Preferred role</Label>
                      <Select value={roleId} onValueChange={(v) => setValue("roleId", v)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                        <SelectContent>
                          {volunteerRoles.map((r) => (
                            <SelectItem key={r.id} value={r.id}>
                              {r.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.roleId && (
                        <p className="mt-1 text-sm text-mles-red">{errors.roleId.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="experience">Relevant experience</Label>
                      <Textarea
                        id="experience"
                        placeholder="Teaching, events, Malayalam fluency, etc."
                        {...register("experience")}
                      />
                      {errors.experience && (
                        <p className="mt-1 text-sm text-mles-red">{errors.experience.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="availability">Availability</Label>
                      <Input
                        id="availability"
                        placeholder="e.g. Weekends, weekday evenings"
                        {...register("availability")}
                      />
                      {errors.availability && (
                        <p className="mt-1 text-sm text-mles-red">
                          {errors.availability.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="message">Additional message</Label>
                      <Textarea id="message" {...register("message")} />
                    </div>
                    <Button type="submit" variant="gold" className="w-full">
                      Submit Application
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
