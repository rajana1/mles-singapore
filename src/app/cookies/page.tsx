import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How MLES Singapore uses cookies and similar technologies on this website.",
};

export default function CookiesPage() {
  return (
    <div className="section-pad">
      <div className="container-mles max-w-3xl">
        <Breadcrumbs items={[{ label: "Cookie Policy" }]} />
        <h1 className="font-display text-4xl font-bold text-mles-green-dark">Cookie Policy</h1>
        <p className="mt-2 text-sm text-mles-muted">Last updated: August 2026</p>

        <Card className="mt-8">
          <CardContent className="prose-mles space-y-6 p-6">
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                What are cookies?
              </h2>
              <p className="mt-2">
                Cookies are small text files stored on your device when you visit a website. They
                help the site remember preferences, improve performance and understand how visitors
                use our pages.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                How MLES uses cookies
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  <strong>Essential cookies</strong> — required for basic site functionality such as
                  registration forms and session management.
                </li>
                <li>
                  <strong>Preference cookies</strong> — remember language and display settings.
                </li>
                <li>
                  <strong>Analytics cookies</strong> — help us understand traffic and improve content
                  (used in aggregated, anonymised form where possible).
                </li>
              </ul>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                Local storage
              </h2>
              <p className="mt-2">
                This demo site may store registration submissions in your browser&apos;s local storage
                until a backend database is connected. This data remains on your device and is not
                transmitted to MLES servers in the demo environment.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">
                Managing cookies
              </h2>
              <p className="mt-2">
                You can control or delete cookies through your browser settings. Disabling essential
                cookies may affect registration and other interactive features. When you first visit,
                our cookie notice allows you to acknowledge this policy.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-mles-green-dark">Contact</h2>
              <p className="mt-2">
                Cookie or privacy questions:{" "}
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
