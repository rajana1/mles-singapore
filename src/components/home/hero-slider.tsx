"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { HomepageSlide } from "@/types";

function isLocalImage(src: string) {
  return src.startsWith("/") || src.startsWith("blob:");
}

export function HeroSlider({ initialSlides = [] }: { initialSlides?: HomepageSlide[] }) {
  const [slides, setSlides] = useState<HomepageSlide[]>(initialSlides);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(initialSlides.length > 0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/slider?t=" + Date.now(), { cache: "no-store" });
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        if (!cancelled) {
          setSlides(data.slides || []);
          setIndex(0);
        }
      } catch {
        // keep initialSlides if API fails
      } finally {
        if (!cancelled) setLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const next = useCallback(() => {
    setIndex((i) => (slides.length ? (i + 1) % slides.length : 0));
  }, [slides.length]);

  const prev = useCallback(() => {
    setIndex((i) => (slides.length ? (i - 1 + slides.length) % slides.length : 0));
  }, [slides.length]);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, next, slides.length]);

  if (!loaded) {
    return (
      <section className="relative h-[58vh] min-h-[360px] w-full bg-mles-green-dark md:h-[64vh]" />
    );
  }

  if (!slides.length) {
    return (
      <section className="relative flex h-[58vh] min-h-[360px] w-full items-center bg-gradient-to-br from-[#083d75] to-[#0b5cad] md:h-[64vh]">
        <div className="container-mles text-white">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-mles-gold">
            MLES Singapore
          </p>
          <h1 className="font-display text-4xl font-bold md:text-5xl">
            Malayalam Language Education Society
          </h1>
          <p className="mt-4 max-w-xl text-white/85">
            Learn Malayalam and stay connected to your roots in Singapore.
          </p>
          <div className="mt-7">
            <Button asChild size="lg" variant="gold">
              <Link href="/register">Register Now</Link>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const slide = slides[Math.min(index, slides.length - 1)];

  return (
    <section
      className="relative h-[58vh] min-h-[360px] w-full overflow-hidden md:h-[64vh]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStart === null) return;
        const diff = e.changedTouches[0].clientX - touchStart;
        if (diff > 50) prev();
        if (diff < -50) next();
        setTouchStart(null);
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.headline}
            fill
            priority={index === 0}
            className="object-cover object-center"
            sizes="100vw"
            unoptimized={isLocalImage(slide.image)}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#083d75]/90 via-[#0b5cad]/60 to-black/25" />
        </motion.div>
      </AnimatePresence>

      <div className="container-mles relative z-10 flex h-full items-center">
        <motion.div
          key={`copy-${slide.id}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-2xl text-white"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-mles-gold">
            MLES Singapore
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            {slide.headline}
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/85 md:text-lg">
            {slide.description}
          </p>
          <div className="mt-7">
            <Button asChild size="lg" variant="gold">
              <Link href={slide.buttonLink}>{slide.buttonLabel}</Link>
            </Button>
          </div>
        </motion.div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white backdrop-blur hover:bg-white/25 md:left-6"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white backdrop-blur hover:bg-white/25 md:right-6"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-mles-gold" : "w-2.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
