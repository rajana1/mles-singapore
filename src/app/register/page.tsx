"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Baby,
  Calendar,
  CheckCircle,
  GraduationCap,
  HeartHandshake,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import {
  events,
  getAllUpcomingClasses,
  getEventBySlug,
} from "@/data/mock";
import { images } from "@/config/images";
import { formatCurrency, generateReference } from "@/lib/utils";
import { formatSg } from "@/lib/date";
import { canRegisterForEvent } from "@/lib/statuses";

const childSchema = z.object({
  name: z.string().min(2, "Child name required"),
  dateOfBirth: z.string().min(1, "Date of birth required"),
  classSlug: z.string().min(1, "Select a class"),
});

const classRegistrationSchema = z.object({
  parentName: z.string().min(2, "Parent/guardian name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(8, "Phone required"),
  address: z.string().min(5, "Address required"),
  children: z.array(childSchema).min(1, "Add at least one child"),
  agreeTerms: z.boolean().refine((v) => v, "You must agree to the terms"),
});

const eventRegistrationSchema = z.object({
  fullName: z.string().min(2, "Full name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(8, "Phone required"),
  participants: z.coerce.number().min(1).max(10),
  notes: z.string().optional(),
  agreeTerms: z.boolean().refine((v) => v, "You must agree to the terms"),
});

type ClassFormData = z.infer<typeof classRegistrationSchema>;
type EventFormData = z.infer<typeof eventRegistrationSchema>;

const REGISTRATION_OPTIONS = [
  {
    id: "child",
    label: "Register a child",
    description: "Enrol one or more children in Malayalam classes.",
    icon: Baby,
    href: "/register?type=class",
  },
  {
    id: "adult",
    label: "Adult learner",
    description: "Register for adult or conversational Malayalam classes.",
    icon: GraduationCap,
    href: "/register?type=class&audience=adults",
  },
  {
    id: "event",
    label: "Event registration",
    description: "Sign up for competitions, workshops and celebrations.",
    icon: Calendar,
    href: "/register?type=event",
  },
  {
    id: "volunteer",
    label: "Volunteer",
    description: "Apply to support MLES programmes.",
    icon: HeartHandshake,
    href: "/volunteer",
  },
  {
    id: "membership",
    label: "Membership",
    description: "Apply for annual MLES family membership.",
    icon: Users,
    href: "/membership",
  },
];

function saveRegistration(data: Record<string, unknown>) {
  const key = "mles-registrations";
  const existing = JSON.parse(localStorage.getItem(key) || "[]");
  existing.push({ ...data, submittedAt: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(existing));
}

function ClassRegistrationForm({ preselectedClass }: { preselectedClass?: string }) {
  const upcoming = getAllUpcomingClasses();
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ClassFormData>({
    resolver: zodResolver(classRegistrationSchema),
    defaultValues: {
      agreeTerms: false,
      children: [{ name: "", dateOfBirth: "", classSlug: preselectedClass || "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "children" });
  const agreeTerms = watch("agreeTerms");

  useEffect(() => {
    if (preselectedClass) {
      setValue("children.0.classSlug", preselectedClass);
    }
  }, [preselectedClass, setValue]);

  const onSubmit = (data: ClassFormData) => {
    const reference = generateReference("CLS");
    saveRegistration({ ...data, reference, type: "class" });
    setConfirmed({ reference });
    toast.success("Registration submitted!", { description: `Reference: ${reference}` });
  };

  if (confirmed) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <CheckCircle className="mx-auto h-14 w-14 text-mles-green" />
          <h2 className="mt-4 font-display text-2xl font-bold text-mles-green-dark">
            Registration Confirmed
          </h2>
          <p className="mt-2 text-mles-muted">
            Your reference number is{" "}
            <strong className="text-mles-green">{confirmed.reference}</strong>
          </p>
          <p className="mt-2 text-sm text-mles-muted">
            A confirmation email will be sent within 2 working days. Please save your reference
            number.
          </p>
          <Button asChild variant="gold" className="mt-6">
            <Link href="/classes">Browse More Classes</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <SectionHeading
          title="Class registration"
          description="Register one or more children for upcoming Malayalam classes."
          className="mb-6"
        />
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="parentName">Parent / guardian name</Label>
              <Input id="parentName" {...register("parentName")} />
              {errors.parentName && (
                <p className="mt-1 text-sm text-mles-red">{errors.parentName.message}</p>
              )}
            </div>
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
            <div>
              <Label htmlFor="address">Address</Label>
              <Input id="address" {...register("address")} />
              {errors.address && (
                <p className="mt-1 text-sm text-mles-red">{errors.address.message}</p>
              )}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <Label>Children</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => append({ name: "", dateOfBirth: "", classSlug: "" })}
              >
                <Plus className="mr-1 h-4 w-4" /> Add child
              </Button>
            </div>
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="mb-4 rounded-2xl border border-mles-green/10 bg-mles-cream/30 p-4"
              >
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-semibold text-mles-green-dark">Child {index + 1}</p>
                  {fields.length > 1 && (
                    <Button type="button" variant="ghost" size="sm" onClick={() => remove(index)}>
                      <Trash2 className="h-4 w-4 text-mles-red" />
                    </Button>
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <Label>Name</Label>
                    <Input {...register(`children.${index}.name`)} />
                    {errors.children?.[index]?.name && (
                      <p className="mt-1 text-sm text-mles-red">
                        {errors.children[index]?.name?.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label>Date of birth</Label>
                    <Input type="date" {...register(`children.${index}.dateOfBirth`)} />
                    {errors.children?.[index]?.dateOfBirth && (
                      <p className="mt-1 text-sm text-mles-red">
                        {errors.children[index]?.dateOfBirth?.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label>Class</Label>
                    <Select
                      value={watch(`children.${index}.classSlug`)}
                      onValueChange={(v) => setValue(`children.${index}.classSlug`, v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        {upcoming.map((c) => (
                          <SelectItem key={c.id} value={c.slug}>
                            {c.courseName} — {c.locationName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.children?.[index]?.classSlug && (
                      <p className="mt-1 text-sm text-mles-red">
                        {errors.children[index]?.classSlug?.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2">
            <Checkbox
              id="agreeTermsClass"
              checked={agreeTerms}
              onCheckedChange={(v) => setValue("agreeTerms", v === true)}
            />
            <Label htmlFor="agreeTermsClass" className="text-sm leading-snug">
              I agree to MLES class terms, fees and data collection for registration processing.
            </Label>
          </div>
          {errors.agreeTerms && (
            <p className="text-sm text-mles-red">{errors.agreeTerms.message}</p>
          )}

          <Button type="submit" variant="gold" className="w-full">
            Submit Registration
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function EventRegistrationForm({ preselectedEvent }: { preselectedEvent?: string }) {
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);
  const event = preselectedEvent ? getEventBySlug(preselectedEvent) : undefined;
  const openEvents = events.filter((e) => canRegisterForEvent(e));

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<EventFormData>({
    resolver: zodResolver(eventRegistrationSchema),
    defaultValues: { agreeTerms: false, participants: 1 },
  });

  const [selectedEventSlug, setSelectedEventSlug] = useState(preselectedEvent || "");
  const selectedEvent = getEventBySlug(selectedEventSlug);
  const agreeTerms = watch("agreeTerms");

  useEffect(() => {
    if (preselectedEvent) setSelectedEventSlug(preselectedEvent);
  }, [preselectedEvent]);

  const onSubmit = (data: EventFormData) => {
    const reference = generateReference("EVT");
    saveRegistration({
      ...data,
      eventSlug: selectedEventSlug,
      reference,
      type: "event",
    });
    setConfirmed({ reference });
    toast.success("Event registration submitted!", { description: `Reference: ${reference}` });
  };

  if (confirmed) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <CheckCircle className="mx-auto h-14 w-14 text-mles-green" />
          <h2 className="mt-4 font-display text-2xl font-bold text-mles-green-dark">
            Event Registration Confirmed
          </h2>
          <p className="mt-2 text-mles-muted">
            Reference: <strong className="text-mles-green">{confirmed.reference}</strong>
          </p>
          <Button asChild variant="gold" className="mt-6">
            <Link href="/events">View More Events</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <SectionHeading title="Event registration" className="mb-6" />
        {event && (
          <div className="mb-6 rounded-2xl bg-mles-green-light/50 p-4">
            <p className="font-semibold text-mles-green-dark">{event.title}</p>
            <p className="text-sm text-mles-muted">
              {formatSg(event.startDate)} · {event.fees > 0 ? formatCurrency(event.fees) : "Free"}
            </p>
          </div>
        )}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {!preselectedEvent && (
            <div>
              <Label>Select event</Label>
              <Select value={selectedEventSlug} onValueChange={setSelectedEventSlug}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose an event" />
                </SelectTrigger>
                <SelectContent>
                  {openEvents.map((e) => (
                    <SelectItem key={e.id} value={e.slug}>
                      {e.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          {selectedEvent && (
            <p className="text-sm text-mles-muted">
              {selectedEvent.venue} · Seats: {selectedEvent.availableSeats} remaining
            </p>
          )}
          <div>
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" {...register("fullName")} />
            {errors.fullName && (
              <p className="mt-1 text-sm text-mles-red">{errors.fullName.message}</p>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="eventEmail">Email</Label>
              <Input id="eventEmail" type="email" {...register("email")} />
              {errors.email && (
                <p className="mt-1 text-sm text-mles-red">{errors.email.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="eventPhone">Phone</Label>
              <Input id="eventPhone" {...register("phone")} />
              {errors.phone && (
                <p className="mt-1 text-sm text-mles-red">{errors.phone.message}</p>
              )}
            </div>
          </div>
          <div>
            <Label htmlFor="participants">Number of participants</Label>
            <Input id="participants" type="number" min={1} max={10} {...register("participants")} />
            {errors.participants && (
              <p className="mt-1 text-sm text-mles-red">{errors.participants.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea id="notes" {...register("notes")} />
          </div>
          <div className="flex items-start gap-2">
            <Checkbox
              id="agreeTermsEvent"
              checked={agreeTerms}
              onCheckedChange={(v) => setValue("agreeTerms", v === true)}
            />
            <Label htmlFor="agreeTermsEvent" className="text-sm leading-snug">
              I agree to event terms and registration policies.
            </Label>
          </div>
          {errors.agreeTerms && (
            <p className="text-sm text-mles-red">{errors.agreeTerms.message}</p>
          )}
          <Button
            type="submit"
            variant="gold"
            className="w-full"
            disabled={!selectedEventSlug}
          >
            Register for Event
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function RegistrationHub() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {REGISTRATION_OPTIONS.map((opt) => {
        const Icon = opt.icon;
        return (
          <Card key={opt.id} className="transition hover:shadow-lift">
            <CardContent className="flex h-full flex-col p-6">
              <Icon className="h-8 w-8 text-mles-gold" />
              <h3 className="mt-3 font-display text-lg font-semibold text-mles-green-dark">
                {opt.label}
              </h3>
              <p className="mt-2 flex-1 text-sm text-mles-muted">{opt.description}</p>
              <Button asChild variant="gold" className="mt-4">
                <Link href={opt.href}>Get Started</Link>
              </Button>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function RegisterContent() {
  const params = useSearchParams();
  const type = params.get("type");
  const classSlug = params.get("class") || undefined;
  const eventSlug = params.get("event") || undefined;

  if (type === "class") {
    return <ClassRegistrationForm preselectedClass={classSlug} />;
  }

  if (type === "event") {
    return <EventRegistrationForm preselectedEvent={eventSlug} />;
  }

  return (
    <>
      <SectionHeading
        title="What would you like to register for?"
        description="Choose an option below to get started."
        className="mb-8"
      />
      <RegistrationHub />
    </>
  );
}

export default function RegisterPage() {
  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.singapore.gardensByTheBay})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs items={[{ label: "Register" }]} />
          <h1 className="font-display text-4xl font-bold">Registration Hub</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Register for classes, events, membership or volunteer opportunities with MLES Singapore.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles">
          <Suspense fallback={<div className="py-10 text-mles-muted">Loading...</div>}>
            <RegisterContent />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
