import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  HandHelping,
  MapPin,
  GraduationCap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const actions = [
  {
    href: "/register?type=class",
    label: "Register for Classes",
    icon: GraduationCap,
    tone: "bg-mles-green text-white",
  },
  {
    href: "/events",
    label: "View Upcoming Events",
    icon: CalendarDays,
    tone: "bg-white text-mles-green",
  },
  {
    href: "/locations",
    label: "Find a Class Location",
    icon: MapPin,
    tone: "bg-white text-mles-green",
  },
  {
    href: "/resources",
    label: "Explore Learning Resources",
    icon: BookOpen,
    tone: "bg-white text-mles-green",
  },
  {
    href: "/volunteer",
    label: "Become a Volunteer",
    icon: HandHelping,
    tone: "bg-mles-gold text-mles-green-dark",
  },
];

export function QuickActions() {
  return (
    <section className="relative -mt-10 z-20">
      <div className="container-mles">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {actions.map((action) => (
            <Link key={action.href} href={action.href} className="group">
              <Card
                className={`h-full border-0 shadow-lift transition group-hover:-translate-y-1 ${action.tone}`}
              >
                <CardContent className="flex items-center gap-3 p-5">
                  <action.icon className="h-6 w-6 shrink-0" />
                  <span className="text-sm font-semibold leading-snug">
                    {action.label}
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
