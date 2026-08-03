import Link from "next/link";
import { Home, GraduationCap, Mail, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="section-pad">
      <div className="container-mles flex min-h-[50vh] flex-col items-center justify-center text-center">
        <Card className="max-w-lg shadow-lift">
          <CardContent className="p-10">
            <p className="font-display text-7xl font-bold text-mles-gold">404</p>
            <h1 className="mt-4 font-display text-3xl font-bold text-mles-green-dark">
              Page not found
            </h1>
            <p className="mt-3 text-mles-muted">
              Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved
              or the link might be incorrect.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild variant="gold">
                <Link href="/">
                  <Home className="mr-2 h-4 w-4" /> Home
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/classes">
                  <GraduationCap className="mr-2 h-4 w-4" /> Classes
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">
                  <Mail className="mr-2 h-4 w-4" /> Contact
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/search">
                  <Search className="mr-2 h-4 w-4" /> Search
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
