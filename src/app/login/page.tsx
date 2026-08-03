"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/config/site";
import {
  getPortalPath,
  setAuthSession,
  type AuthRole,
} from "@/lib/auth";
import { images } from "@/config/images";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Invalid user ID or password");
        setLoading(false);
        return;
      }

      setAuthSession({ email: data.email, role: data.role as AuthRole });
      toast.success("Signed in successfully");

      const next = searchParams.get("next");
      const destination =
        next && next.startsWith("/portal")
          ? next
          : getPortalPath(data.role as AuthRole);
      router.replace(destination);
      router.refresh();
    } catch {
      toast.error("Sign in failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl rounded-2xl border border-mles-green/10 bg-white p-10 shadow-lift">
      <div className="mb-6 text-center">
        <Image
          src="/brand/mles-logo.png"
          alt="MLES Singapore"
          width={64}
          height={64}
          className="mx-auto h-14 w-14 object-contain"
          priority
        />
        <h1 className="mt-4 font-display text-2xl font-bold text-mles-green-dark">
          Sign in
        </h1>
        <p className="mt-1.5 text-sm text-mles-muted">{siteConfig.shortName}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-sm">
            User ID
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="username"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-11 rounded-lg"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password" className="text-sm">
            Password
          </Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="h-11 rounded-lg"
          />
        </div>
        <Button
          type="submit"
          className="mt-1 h-11 w-full rounded-lg"
          disabled={loading}
        >
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-mles-muted">
        <Link href="/" className="text-mles-green hover:underline">
          ← Back to website
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="relative flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-10">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(8,61,117,.82), rgba(8,61,117,.88)), url(${images.singapore.marinaBaySands})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative z-10">
        <Suspense
          fallback={
            <div className="flex h-52 w-full max-w-xl items-center justify-center rounded-2xl bg-white">
              <div className="h-6 w-6 animate-pulse rounded-full bg-mles-green/20" />
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
