"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Eye, Maximize2, Sparkles, X, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

type OfficeZone = "all" | "boardroom" | "open" | "pods" | "breakout";

interface OfficeSpaceItem {
  id: string;
  title: string;
  category: OfficeZone;
  categoryLabel: string;
  image: string;
  tagline: string;
  area: string;
  capacity: string;
  features: string[];
  description: string;
}

const OFFICE_SPACES: OfficeSpaceItem[] = [
  {
    id: "boardroom-main",
    title: "Executive Boardroom & Sculpted Timber Core",
    category: "boardroom",
    categoryLabel: "Boardroom & Cabins",
    image: "/nikhil/the-working-floor/working-floor-01.jpg",
    tagline: "Double-glazed acoustic enclosure with sculpted oak columns",
    area: "850 sq ft",
    capacity: "16–20 People",
    features: ["Acoustic Double Glazing", "Smart Conferencing Array", "Sculpted Oak Feature Column"],
    description: "Framed in slim black steel profiles to preserve unbroken daylight across the floorplate while isolating boardroom audio."
  },
  {
    id: "open-workstation-daylight",
    title: "Linear Workstation Neighborhoods",
    category: "open",
    categoryLabel: "Open Workspaces",
    image: "/nikhil/the-working-floor/working-floor-04.jpg",
    tagline: "Daylight-optimized benching with biophilic planter dividers",
    area: "3,200 sq ft",
    capacity: "48 Workstations",
    features: ["Ergonomic Sit-Stand Options", "Integrated Wire Management", "Biophilic Planters"],
    description: "Positioned directly along the perimeter curtain wall to maximize natural circadian illumination throughout working hours."
  },
  {
    id: "acoustic-focus-booths",
    title: "Acoustic Pods & Phone Booths",
    category: "pods",
    categoryLabel: "Focus Pods",
    image: "/nikhil/the-working-floor/working-floor-08.jpg",
    tagline: "Private micro-environments for focused calls and 1-on-1s",
    area: "180 sq ft",
    capacity: "1–2 People / Pod",
    features: ["42dB Sound Reduction", "Internal Air Circulation", "Automated Task Lighting"],
    description: "Equipped with high-density acoustic foam and sound-dampened glass doors to ensure crystal-clear calls without floor echo."
  },
  {
    id: "social-pantry-breakout",
    title: "Terrazzo Social Hub & Town Hall",
    category: "breakout",
    categoryLabel: "Café & Breakout",
    image: "/nikhil/the-working-floor/working-floor-19.jpg",
    tagline: "Green herringbone tiling with bespoke terrazzo island",
    area: "1,400 sq ft",
    capacity: "35+ People",
    features: ["Custom Terrazzo Island", "Slatted Timber Ceiling", "Flexible Modular Seating"],
    description: "A dual-purpose social heart that shifts effortlessly from morning coffee and informal syncs to all-hands evening presentations."
  },
  {
    id: "director-suite",
    title: "Managing Director's Corner Suite",
    category: "boardroom",
    categoryLabel: "Boardroom & Cabins",
    image: "/nikhil/the-working-floor/working-floor-12.jpg",
    tagline: "Fluted walnut joinery with backlit architectural niches",
    area: "420 sq ft",
    capacity: "4–6 People",
    features: ["Bespoke Executive Desk", "Fluted Wall Panelling", "Tan Leather Lounge"],
    description: "Combines private leadership desk space with an intimate 4-person discussion lounge bathed in warm, diffuse lighting."
  },
  {
    id: "collab-focus-zone",
    title: "Agile Brainstorming Alcove",
    category: "open",
    categoryLabel: "Open Workspaces",
    image: "/nikhil/the-working-floor/working-floor-05.jpg",
    tagline: "Semi-private collaboration nook with writable surfaces",
    area: "320 sq ft",
    capacity: "6–8 People",
    features: ["Magnetic Glass Whiteboard", "Acoustic Wall Felt", "Moveable Stools"],
    description: "Designed for rapid sprint discussions and creative reviews without occupying an entire formal boardroom."
  },
  {
    id: "terrazzo-high-table",
    title: "Communal High-Top & Barista Bar",
    category: "breakout",
    categoryLabel: "Café & Breakout",
    image: "/nikhil/the-working-floor/working-floor-18.jpg",
    tagline: "High-top collaboration table with integrated power docking",
    area: "650 sq ft",
    capacity: "12–16 People",
    features: ["Embedded Wireless Chargers", "Overhead Warm Linear Beam", "Terrazzo Countertop"],
    description: "Encourages casual cross-team conversations while offering a vibrant change of posture throughout the workday."
  },
  {
    id: "glass-conference-suite",
    title: "Acoustic Glass Conference Suite",
    category: "boardroom",
    categoryLabel: "Boardroom & Cabins",
    image: "/nikhil/the-working-floor/working-floor-03.jpg",
    tagline: "Minimalist conference room with soft perimeter coves",
    area: "520 sq ft",
    capacity: "10–12 People",
    features: ["Concealed Cable Routing", "Anti-Glare Glazing", "Custom Fluted Credenza"],
    description: "An elegant, distraction-free environment calibrated for high-stakes investor presentations and cross-border client meetings."
  },
  {
    id: "acoustic-privacy-pods",
    title: "Modular Solo Focus Sanctuaries",
    category: "pods",
    categoryLabel: "Focus Pods",
    image: "/nikhil/the-working-floor/working-floor-09.jpg",
    tagline: "Compact soundproof cells for heads-down deep work",
    area: "120 sq ft",
    capacity: "1 Person / Pod",
    features: ["Ultra-Quiet Ventilation", "Dimmable Task Luminaire", "Ergonomic Perch Seat"],
    description: "Eliminates open-office auditory fatigue, granting employees rapid access to uninterrupted deep flow states."
  },
  {
    id: "reception-gallery-core",
    title: "Architectural Welcome Lobby & Arrival",
    category: "breakout",
    categoryLabel: "Café & Breakout",
    image: "/nikhil/the-working-floor/working-floor-02.jpg",
    tagline: "Curved statement entry with illuminated brand signage",
    area: "750 sq ft",
    capacity: "Reception & Lounge",
    features: ["Micro-Cement Flooring", "Concealed LED Washers", "Sculptural Lounge Chairs"],
    description: "Delivers an immediate sense of quiet prestige and modern sophistication the moment clients step off the elevator."
  },
  {
    id: "team-neighborhood-cluster",
    title: "Dynamic Team Neighbourhoods",
    category: "open",
    categoryLabel: "Open Workspaces",
    image: "/nikhil/the-working-floor/working-floor-06.jpg",
    tagline: "Modular benching clusters with acoustic pinboards",
    area: "1,800 sq ft",
    capacity: "24 Workstations",
    features: ["Sound-Baffled Ceiling Rafts", "Under-Desk Storage Pods", "Daylight Sensing"],
    description: "Configurable cluster topology that adapts seamlessly to departmental headcount expansion without restructuring."
  },
  {
    id: "quiet-restroom-suite",
    title: "Hotel-Calibre Corporate Washrooms",
    category: "breakout",
    categoryLabel: "Café & Breakout",
    image: "/nikhil/the-working-floor/working-floor-22.jpg",
    tagline: "Natural stone surfaces with touchless matte-black fittings",
    area: "380 sq ft",
    capacity: "Multi-Stall",
    features: ["Beige Honed Limestone", "Concealed Ambient Lighting", "Touchless German Fixtures"],
    description: "Extending the same rigorous design language and sensory refinement to every touchpoint on the floor."
  }
];

const CATEGORIES: { key: OfficeZone; label: string; count: number }[] = [
  { key: "all", label: "All Spaces", count: OFFICE_SPACES.length },
  { key: "boardroom", label: "Boardrooms & Cabins", count: 3 },
  { key: "open", label: "Open Workspaces", count: 3 },
  { key: "pods", label: "Focus Pods & Booths", count: 2 },
  { key: "breakout", label: "Cafeteria & Lounge", count: 4 },
];

export function OfficeShowcaseSection() {
  const [activeTab, setActiveTab] = React.useState<OfficeZone>("all");
  const [selectedSpace, setSelectedSpace] = React.useState<OfficeSpaceItem | null>(null);

  const filteredSpaces = React.useMemo(() => {
    if (activeTab === "all") return OFFICE_SPACES;
    return OFFICE_SPACES.filter((s) => s.category === activeTab);
  }, [activeTab]);

  return (
    <section id="office-showcase" className="relative overflow-hidden bg-background py-24 sm:py-32">
      {/* Background radial accent */}
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Header */}
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.2em] text-accent">
              <Building2 className="size-3.5" />
              Corporate & Commercial Architecture
            </div>
            <h2 className="text-balance font-heading text-3xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
              Workplaces designed for focus and built to scale.
            </h2>
            <p className="text-pretty text-base text-muted-foreground sm:text-lg">
              Explore our comprehensive portfolio of modern office floors, executive boardrooms, acoustic focus pods, and social hubs — engineered for high-performance teams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/services/commercial"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
            >
              Commercial Services
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              View Full Archive
            </Link>
          </div>
        </Reveal>

        {/* Filter Pills */}
        <Reveal delay={100} className="mt-12">
          <div className="flex flex-wrap items-center gap-2 border-b border-border/60 pb-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveTab(cat.key)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                  activeTab === cat.key
                    ? "bg-foreground text-background shadow-md"
                    : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                )}
              >
                <span>{cat.label}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[0.7rem] font-mono",
                    activeTab === cat.key
                      ? "bg-background/20 text-background"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Office Gallery Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSpaces.map((space, idx) => (
            <Reveal key={space.id} delay={idx * 50}>
              <div
                onClick={() => setSelectedSpace(space)}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-border/60 bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-2xl hover:shadow-charcoal/10"
              >
                {/* Image Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  <Image
                    src={space.image}
                    alt={space.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60" />

                  {/* Top Badges */}
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                    <span className="rounded-full bg-background/90 px-3 py-1 text-[0.72rem] font-medium tracking-wide text-foreground shadow-sm backdrop-blur-md">
                      {space.categoryLabel}
                    </span>
                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                      <Maximize2 className="size-3.5" />
                    </span>
                  </div>

                  {/* Bottom Image Stats */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                    <span className="font-mono text-white/80">{space.area}</span>
                    <span className="rounded-md bg-white/20 px-2 py-0.5 text-[0.7rem] backdrop-blur-xs">
                      {space.capacity}
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-medium leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent">
                    {space.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {space.tagline}
                  </p>

                  {/* Feature Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                    {space.features.slice(0, 2).map((feat) => (
                      <span
                        key={feat}
                        className="inline-flex items-center gap-1 rounded-md bg-secondary/80 px-2.5 py-1 text-[0.72rem] text-secondary-foreground"
                      >
                        <CheckCircle2 className="size-3 text-accent" />
                        {feat}
                      </span>
                    ))}
                  </div>

                  {/* Action Link */}
                  <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-4 text-xs font-medium text-foreground">
                    <span className="inline-flex items-center gap-1.5 group-hover:text-accent">
                      <Eye className="size-3.5" />
                      View High-Res Details
                    </span>
                    <ArrowRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Corporate Consultation Banner */}
        <Reveal delay={150} className="mt-16 overflow-hidden rounded-3xl border border-accent/20 bg-linear-to-br from-walnut to-charcoal p-8 text-ivory sm:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-terracotta">
                <Sparkles className="size-3.5" />
                Planning an Office Relocation or Fit-Out?
              </div>
              <h3 className="font-heading text-2xl font-medium tracking-tight sm:text-4xl text-white">
                Turn your floorplate into a high-performance workplace.
              </h3>
              <p className="text-sm text-ivory/70 sm:text-base leading-relaxed">
                From 500 sq ft satellite studios to 25,000 sq ft enterprise headquarters — we visualize and coordinate every partition, MEP service route, and acoustic wall in 3D before construction starts.
              </p>
            </div>

            <div className="flex shrink-0 flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-8 py-3.5 text-sm font-medium text-white shadow-lg transition-transform duration-300 hover:-translate-y-0.5 hover:bg-terracotta/90"
              >
                Book Workspace Consultation
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/services/commercial"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                Explore Scope & Pricing
              </Link>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Modal / Lightbox for detailed view */}
      {selectedSpace && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in duration-300"
          onClick={() => setSelectedSpace(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/10 bg-card text-card-foreground shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedSpace(null)}
              className="absolute right-4 top-4 z-20 flex size-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-transform hover:scale-110"
              aria-label="Close dialog"
            >
              <X className="size-5" />
            </button>

            {/* Modal Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              <Image
                src={selectedSpace.image}
                alt={selectedSpace.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/20" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground uppercase tracking-wider">
                  {selectedSpace.categoryLabel}
                </span>
                <h3 className="mt-2 font-heading text-2xl font-bold sm:text-3xl text-white">
                  {selectedSpace.title}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <p className="text-base text-foreground/90 sm:text-lg leading-relaxed">
                {selectedSpace.description}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-2xl bg-secondary/50 p-5 border border-border/60">
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Footprint</div>
                  <div className="mt-1 font-heading text-lg font-semibold text-foreground">{selectedSpace.area}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Capacity</div>
                  <div className="mt-1 font-heading text-lg font-semibold text-foreground">{selectedSpace.capacity}</div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Delivery</div>
                  <div className="mt-1 font-heading text-lg font-semibold text-foreground">Turnkey Fit-Out</div>
                </div>
              </div>

              {/* Feature Highlights */}
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Architectural & Engineering Specifications
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {selectedSpace.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle2 className="size-4 shrink-0 text-accent" />
                      <span>{feat}</span>
                    </li>
                  ))}
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle2 className="size-4 shrink-0 text-accent" />
                    <span>MEP & HVAC Airflow Synchronized</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle2 className="size-4 shrink-0 text-accent" />
                    <span>Real-Time 3D Interactive Walkthrough Link</span>
                  </li>
                </ul>
              </div>

              {/* Footer CTA */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6">
                <Link
                  href="/services/commercial"
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                >
                  Learn more about commercial fit-out phases
                  <ArrowRight className="size-4" />
                </Link>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedSpace(null)}
                    className="rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-muted"
                  >
                    Close
                  </button>
                  <Link
                    href="/contact"
                    className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 shadow"
                  >
                    Inquire For Your Office
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
