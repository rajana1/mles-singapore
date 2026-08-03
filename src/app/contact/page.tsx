"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, MapPin, Phone, Share2, Globe, Video, MessageCircle } from "lucide-react";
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
import { siteConfig } from "@/config/site";
import { images } from "@/config/images";
import { generateReference } from "@/lib/utils";

const ENQUIRY_CATEGORIES = [
  "General enquiry",
  "Class registration",
  "Event registration",
  "Membership",
  "Volunteering",
  "Media / press",
  "Feedback",
  "Other",
];

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  category: z.string().min(1, "Please select a category"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

function saveEnquiry(data: FormData & { reference: string }) {
  const key = "mles-enquiries";
  const existing = JSON.parse(localStorage.getItem(key) || "[]");
  existing.push({ ...data, submittedAt: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(existing));
}

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const category = watch("category");

  const onSubmit = (data: FormData) => {
    const reference = generateReference("ENQ");
    saveEnquiry({ ...data, reference });
    toast.success("Message sent!", {
      description: `We will respond within 3 working days. Reference: ${reference}`,
    });
    reset();
  };

  const mapEmbedUrl =
    "https://maps.google.com/maps?q=Marina+Bay+Sands+Singapore&output=embed";

  return (
    <div>
      <section
        className="relative overflow-hidden py-14"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.88), rgba(8,61,117,.88)), url(${images.singapore.marinaBaySands})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-mles text-white">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <h1 className="font-display text-4xl font-bold">Contact MLES</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Reach out for class enquiries, event information, membership or general questions.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-mles grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title="Get in touch" />
            <div className="space-y-4">
              <Card>
                <CardContent className="flex items-start gap-4 p-5">
                  <Mail className="mt-1 h-5 w-5 text-mles-green" />
                  <div>
                    <p className="font-semibold text-mles-green-dark">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm text-mles-muted hover:text-mles-green"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-start gap-4 p-5">
                  <Phone className="mt-1 h-5 w-5 text-mles-green" />
                  <div>
                    <p className="font-semibold text-mles-green-dark">Phone</p>
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                      className="text-sm text-mles-muted hover:text-mles-green"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-start gap-4 p-5">
                  <MapPin className="mt-1 h-5 w-5 text-mles-green" />
                  <div>
                    <p className="font-semibold text-mles-green-dark">Address</p>
                    <p className="text-sm text-mles-muted">{siteConfig.address}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <h3 className="mt-8 font-display text-xl font-semibold text-mles-green-dark">
              Follow us
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button asChild variant="outline" size="sm">
                <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer">
                  <Share2 className="mr-2 h-4 w-4" /> Facebook
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">
                  <Globe className="mr-2 h-4 w-4" /> Instagram
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={siteConfig.social.youtube} target="_blank" rel="noreferrer">
                  <Video className="mr-2 h-4 w-4" /> YouTube
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={siteConfig.social.whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
                </a>
              </Button>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl shadow-soft">
              <iframe
                title="Marina Bay Singapore map"
                src={mapEmbedUrl}
                className="h-[280px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <Card>
            <CardContent className="p-6">
              <SectionHeading title="Send an enquiry" className="mb-6" />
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
                    <Label htmlFor="phone">Phone (optional)</Label>
                    <Input id="phone" {...register("phone")} />
                  </div>
                </div>
                <div>
                  <Label>Enquiry category</Label>
                  <Select value={category} onValueChange={(v) => setValue("category", v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {ENQUIRY_CATEGORIES.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.category && (
                    <p className="mt-1 text-sm text-mles-red">{errors.category.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" {...register("subject")} />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-mles-red">{errors.subject.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" rows={5} {...register("message")} />
                  {errors.message && (
                    <p className="mt-1 text-sm text-mles-red">{errors.message.message}</p>
                  )}
                </div>
                <Button type="submit" variant="gold" className="w-full" disabled={isSubmitting}>
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
