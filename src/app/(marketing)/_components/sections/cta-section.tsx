"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Reveal } from "@/components/reveal";

/**
 * Closing call to action — a warm walnut panel with animated ambient glows and smooth CTAs.
 */
export function CtaSection() {
  return (
    <section className="relative bg-background px-4 pb-24 sm:px-6 lg:py-32">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-walnut px-6 py-20 text-center text-ivory sm:px-10 sm:py-28 shadow-2xl">
        {/* Animated subtle radial warmth */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-terracotta/25 via-transparent to-black/30" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-terracotta/25 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="pointer-events-none absolute -bottom-24 -right-16 size-96 rounded-full bg-white/10 blur-3xl"
        />

        <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-ivory/10 px-3.5 py-1 text-xs uppercase tracking-[0.25em] text-ivory/80 backdrop-blur-xs">
            <Sparkles className="size-3.5 text-terracotta" />
            Start your project
          </div>
          <h2 className="text-balance text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            Showcase your work.
            <br />
            Design your vision.
          </h2>
          <p className="max-w-md text-pretty text-lg text-ivory/80">
            Ready to transform your space? Get in touch for an immersive 3D consultation and bring your dream interior to life.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-medium text-charcoal shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-white active:scale-95"
            >
              Book a Consultation
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-7 py-3.5 text-sm font-medium text-ivory backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-ivory/10 hover:border-ivory/60 active:scale-95"
            >
              Explore Portfolio
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

