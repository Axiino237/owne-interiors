"use client";

import * as React from "react";
import { motion } from "motion/react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StatsBand } from "./_components/sections/stats-band";
import { ServicesSection } from "./_components/sections/services-section";
import { FeaturedProjectsSection } from "./_components/sections/featured-projects-section";
import { OfficeShowcaseSection } from "./_components/sections/office-showcase-section";
import { ProcessSection } from "./_components/sections/process-section";
import { GallerySection } from "./_components/sections/gallery-section";
import { FaqSection } from "./_components/sections/faq-section";
import { CtaSection } from "./_components/sections/cta-section";

import Image from "next/image";

// WebGL scene loader (available on-demand or as interactive layer)
const Scene = dynamic(
  () => import("@/components/three/scene").then((m) => m.Scene),
  {
    ssr: false,
    loading: () => null,
  },
);

export default function Home() {
  const [show3D, setShow3D] = React.useState(false);

  return (
    <>
    <main className="flex flex-1 flex-col">
      <section className="relative min-h-svh overflow-hidden">
        {/* Luxury Hero Background Image with subtle cinematic scale animation */}
        <div className="absolute inset-0 -z-20 overflow-hidden bg-charcoal">
          {show3D ? (
            <Scene />
          ) : (
            <motion.div
              initial={{ scale: 1.08, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.4, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative h-full w-full"
            >
              <Image
                src="/services/commercial/open-workspace.png"
                alt="Contemporary Commercial Office Interior Design"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center brightness-[0.85] contrast-[1.05]"
              />
            </motion.div>
          )}
        </div>

        <SiteHeader />

        {/* Editorial scrims: smooth dark-to-light gradient overlays for impeccable typography contrast */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-background/95 via-background/70 to-transparent sm:w-3/4" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-background via-transparent to-black/30" />

        <div className="pointer-events-none mx-auto flex min-h-svh max-w-6xl items-center px-6 sm:px-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.14,
                  delayChildren: 0.2,
                },
              },
            }}
            className="max-w-xl space-y-6"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-background/50 px-3.5 py-1 text-xs uppercase tracking-[0.25em] text-muted-foreground backdrop-blur-md"
            >
              <Sparkles className="size-3.5 text-accent" />
              Interior Design Studio · Workplaces & Homes
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] },
                },
              }}
              className="text-balance text-[2.5rem] font-medium leading-[1.08] tracking-tight sm:text-6xl md:text-7xl"
            >
              See the space.
              <br />
              <span className="bg-linear-to-r from-foreground via-foreground/90 to-accent bg-clip-text">
                Explore the possibilities.
              </span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
              className="max-w-md text-pretty text-lg text-muted-foreground"
            >
              A premium studio experience with immersive 3D visualization for corporate offices and luxury residences.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
              className="pointer-events-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-2"
            >
              {/* Primary: walnut pill with a terracotta fill that sweeps up on hover */}
              <Link
                href="/projects"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20 active:scale-95"
              >
                <span className="absolute inset-0 translate-y-full bg-accent transition-transform duration-400 ease-out group-hover:translate-y-0" />
                <span className="relative z-10 transition-colors duration-300 group-hover:text-accent-foreground">
                  Explore the Portfolio
                </span>
                <ArrowRight className="relative z-10 size-4 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-foreground" />
              </Link>

              <Link
                href="#office-showcase"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/80 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/60 hover:bg-background active:scale-95"
              >
                Office Showcase
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Marketing story — trust, philosophy, services, featured work, office showcase, work, process, FAQ, CTA */}
      <StatsBand />
      <ServicesSection />
      <FeaturedProjectsSection />
      <OfficeShowcaseSection />
      <ProcessSection />
      <GallerySection />
      <FaqSection />
      <CtaSection />
    </main>

    <SiteFooter />
    </>
  );
}
