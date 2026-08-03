import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "MLES Singapore privacy policy — how we collect, use and protect your personal data.",
};

export default function PrivacyPage() {
  return (
    <div className="section-pad">
      <div className="container-mles max-w-3xl">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <h1 className="font-display text-4xl font-bold text-mles-green-dark">Privacy Policy</h1>
        <p className="mt-2 text-sm text-mles-muted">Last updated: August 2026</p>

        <Card className="mt-8">
          <CardContent className="prose-mles space-y-6 p-6">
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                1. Introduction
              </h2>
              <p className="mt-2">
                {siteConfig.fullName} (&quot;MLES&quot;, &quot;we&quot;, &quot;us&quot;) is committed
                to protecting the privacy of students, parents, members, volunteers and visitors to
                our website. This policy explains how we collect, use, disclose and safeguard
                personal data in accordance with the Personal Data Protection Act (PDPA) of
                Singapore.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                2. Information we collect
              </h2>
              <p className="mt-2">We may collect:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Contact details (name, email, phone, address)</li>
                <li>Registration and enrolment information for classes and events</li>
                <li>Child/participant details provided by parents or guardians</li>
                <li>Membership and volunteer application data</li>
                <li>Website usage data via cookies and analytics</li>
              </ul>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                3. How we use your data
              </h2>
              <p className="mt-2">
                Personal data is used to process registrations, communicate programme updates, manage
                membership, coordinate volunteers, improve our services and comply with legal
                obligations. We do not sell personal data to third parties.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                4. Your rights
              </h2>
              <p className="mt-2">
                You may request access to, correction of, or withdrawal of consent for your personal
                data by contacting{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-mles-green hover:underline">
                  {siteConfig.email}
                </a>
                .
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                5. Contact
              </h2>
              <p className="mt-2">
                For privacy enquiries, email{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-mles-green hover:underline">
                  {siteConfig.email}
                </a>{" "}
                or write to {siteConfig.address}.
              </p>
            </section>
          </CardContent>
        </Card>

        <p className="mt-6 text-sm text-mles-muted">
          See also our{" "}
          <Link href="/terms" className="text-mles-green hover:underline">
            Terms of Use
          </Link>{" "}
          and{" "}
          <Link href="/cookies" className="text-mles-green hover:underline">
            Cookie Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
