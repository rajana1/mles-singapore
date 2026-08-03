import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms and conditions for using the MLES Singapore website and services.",
};

export default function TermsPage() {
  return (
    <div className="section-pad">
      <div className="container-mles max-w-3xl">
        <Breadcrumbs items={[{ label: "Terms of Use" }]} />
        <h1 className="font-display text-4xl font-bold text-mles-green-dark">Terms of Use</h1>
        <p className="mt-2 text-sm text-mles-muted">Last updated: August 2026</p>

        <Card className="mt-8">
          <CardContent className="prose-mles space-y-6 p-6">
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                1. Acceptance
              </h2>
              <p className="mt-2">
                By accessing {siteConfig.url} and using MLES services, you agree to these Terms of
                Use. If you do not agree, please do not use our website or submit registrations.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                2. Services
              </h2>
              <p className="mt-2">
                MLES provides Malayalam language education, cultural programmes, events and community
                activities in Singapore. Class availability, schedules, fees and venues are subject
                to change. Registration does not guarantee placement until confirmed by MLES.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                3. Registrations and fees
              </h2>
              <p className="mt-2">
                Parents and guardians are responsible for accurate registration information. Fees,
                refund and transfer policies will be communicated at the time of enrolment. MLES
                reserves the right to cancel or reschedule classes or events due to unforeseen
                circumstances.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                4. Conduct
              </h2>
              <p className="mt-2">
                Users must behave respectfully towards teachers, volunteers, students and other
                community members. MLES may refuse service or remove participants who violate
                community guidelines.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                5. Intellectual property
              </h2>
              <p className="mt-2">
                Website content, learning materials and branding are owned by MLES or used with
                permission. You may not reproduce materials for commercial use without written
                consent.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                6. Contact
              </h2>
              <p className="mt-2">
                Questions about these terms:{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-mles-green hover:underline">
                  {siteConfig.email}
                </a>
              </p>
            </section>
          </CardContent>
        </Card>

        <p className="mt-6 text-sm text-mles-muted">
          See also our{" "}
          <Link href="/privacy" className="text-mles-green hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
