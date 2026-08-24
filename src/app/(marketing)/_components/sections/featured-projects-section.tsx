"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Box, Compass } from "lucide-react";
import { motion } from "motion/react";

import { getProjects, getDesigners } from "@/data";
import { Reveal } from "@/components/reveal";

export function FeaturedProjectsSection() {
  const allProjects = getProjects();
  const designers = getDesigners();
  const designerMap = Object.fromEntries(
    designers.map((d) => [d.slug, d.studioName]),
  );

  // Pick the top 3 signature projects
  const featured = allProjects.slice(0, 3);

  return (
    <section id="featured-work" className="relative bg-background py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs uppercase tracking-[0.25em] text-accent">
              <Compass className="size-3.5" />
              Signature Spaces
            </div>
            <h2 className="text-balance text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">
              Featured Case Studies
            </h2>
            <p className="max-w-xl text-pretty text-lg text-muted-foreground">
              Explore curated residential and commercial interiors with real-time 3D walkthroughs.
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent shrink-0"
          >
            Browse all projects
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Featured Projects Grid */}
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {featured.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-xs transition-shadow duration-500 hover:shadow-xl hover:shadow-charcoal/5"
            >
              <Link
                href={`/designers/${project.designerSlug}/${project.slug}`}
                className="flex flex-col flex-1"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {project.modelUrl && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ivory/95 px-3 py-1 text-[0.7rem] font-medium tracking-wide text-charcoal shadow-xs backdrop-blur-xs">
                      <Box className="size-3.5 text-accent" />
                      3D Experience
                    </span>
                  )}
                  <span className="absolute right-4 top-4 inline-flex items-center rounded-full bg-black/60 px-2.5 py-0.5 text-[0.7rem] font-medium text-white backdrop-blur-xs">
                    {project.spaceType}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="text-xs uppercase tracking-[0.18em] text-accent">
                    {project.location} · {project.year}
                  </div>

                  <h3 className="mt-2 font-heading text-2xl font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>

                  {designerMap[project.designerSlug] && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      by <span className="text-foreground/80 font-medium">{designerMap[project.designerSlug]}</span>
                    </p>
                  )}

                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>

                  <div className="mt-auto pt-6 flex items-center justify-between border-t border-border/40 text-sm font-medium text-foreground">
                    <span className="group-hover:text-accent transition-colors">Explore space</span>
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
