import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Box } from "lucide-react";

import type { Project } from "@/data";

/**
 * A project tile for portfolio grids. Shows the cover, a hover lift, and a
 * "3D" badge when the project ships an explorable model. Pass `designerName`
 * on cross-designer listings (e.g. the global /projects index) to credit the
 * studio; omit it on a designer's own portfolio where that context is implied.
 */
export function ProjectCard({
  project,
  designerName,
}: {
  project: Project;
  designerName?: string;
}) {
  return (
    <Link
      href={`/designers/${project.designerSlug}/${project.slug}`}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/5"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {project.modelUrl && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ivory/90 px-3 py-1 text-[0.7rem] font-medium tracking-wide text-charcoal backdrop-blur">
            <Box className="size-3.5" />
            3D
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent">
          <span>{project.spaceType}</span>
          <span className="text-muted-foreground/50">·</span>
          <span className="text-muted-foreground">{project.year}</span>
        </div>
        
        <h3 className="mt-2.5 font-heading text-2xl leading-snug tracking-tight text-foreground line-clamp-2 min-h-[3.6rem] flex items-start">
          {project.title}
        </h3>
        
        {designerName && (
          <p className="mt-1 text-xs text-muted-foreground">
            by <span className="text-foreground/80">{designerName}</span>
          </p>
        )}
        
        <p className="mt-2.5 line-clamp-3 text-pretty text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        
        <div className="mt-auto pt-6 flex items-center justify-between border-t border-border/40">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground group-hover:text-accent transition-colors">
            View case study
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
