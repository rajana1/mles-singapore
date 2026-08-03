"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { membershipPlan } from "@/data/mock";
import { images } from "@/config/images";
import { formatCurrency, generateReference } from "@/lib/utils";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(8, "Phone number is required"),
  address: z.string().min(5, "Address is required"),
  childrenNames: z.string().optional(),
  message: z.string().optional(),
  agreeTerms: z.boolean().refine((v) => v, "You must agree to the terms"),
});

type FormData = z.infer<typeof schema>;

function saveRegistration(data: FormData & { reference: string; type: string }) {
  const key = "mles-registrations";
  const existing = JSON.parse(localStorage.getItem(key) || "[]");
  existing.push({ ...data, submittedAt: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(existing));
}

export default function MembershipPage() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { agreeTerms: false },
  });

  const agreeTerms = watch("agreeTerms");

  const onSubmit = (data: FormData) => {
    const reference = generateReference("MEM");
    saveRegistration({ ...data, reference, type: "membership" });
    toast.success("Membership application submitted!", {
      description: `Reference: ${reference}`,
    });
  };

  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.singapore.chinatown})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs items={[{ label: "Membership" }]} />
          <h1 className="font-display text-4xl font-bold">MLES Membership</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Support Malayalam education in Singapore and enjoy member benefits throughout the year.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title={membershipPlan.name} />
            <Card className="mb-6">
              <CardContent className="p-6">
                <p className="font-display text-3xl font-bold text-mles-green">
                  {formatCurrency(membershipPlan.fee)}
                  <span className="text-base font-normal text-mles-muted">
                    {" "}
                    / {membershipPlan.period}
                  </span>
                </p>
                <h3 className="mt-6 font-semibold text-mles-green-dark">Benefits</h3>
                <ul className="mt-3 space-y-2">
                  {membershipPlan.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-mles-muted">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-mles-gold" />
                      {b}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 font-semibold text-mles-green-dark">Eligibility</h3>
                <p className="mt-2 text-sm text-mles-muted">{membershipPlan.eligibility}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-start gap-4 p-6">
                <Users className="h-10 w-10 text-mles-green" />
                <div>
                  <h3 className="font-semibold text-mles-green-dark">Family membership</h3>
                  <p className="mt-1 text-sm text-mles-muted">
                    One membership covers your household. Include children&apos;s names in the
                    application for priority class notifications.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="p-6">
              <SectionHeading title="Apply for membership" className="mb-6" />
              {isSubmitSuccessful ? (
                <div className="rounded-2xl bg-mles-green-light p-6 text-center">
                  <CheckCircle className="mx-auto h-12 w-12 text-mles-green" />
                  <p className="mt-4 font-semibold text-mles-green-dark">
                    Application received!
                  </p>
                  <p className="mt-2 text-sm text-mles-muted">
                    We will contact you within 5 working days to confirm your membership.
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
                    <Label htmlFor="address">Singapore address</Label>
                    <Textarea id="address" {...register("address")} />
                    {errors.address && (
                      <p className="mt-1 text-sm text-mles-red">{errors.address.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="childrenNames">Children&apos;s names (optional)</Label>
                    <Input
                      id="childrenNames"
                      placeholder="Comma-separated"
                      {...register("childrenNames")}
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Additional notes</Label>
                    <Textarea id="message" {...register("message")} />
                  </div>
                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="agreeTerms"
                      checked={agreeTerms}
                      onCheckedChange={(v) => setValue("agreeTerms", v === true)}
                    />
                    <Label htmlFor="agreeTerms" className="text-sm leading-snug">
                      I agree to MLES membership terms and the collection of my personal data for
                      membership processing.
                    </Label>
                  </div>
                  {errors.agreeTerms && (
                    <p className="text-sm text-mles-red">{errors.agreeTerms.message}</p>
                  )}
                  <Button type="submit" variant="gold" className="w-full">
                    Submit Application · {formatCurrency(membershipPlan.fee)}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
