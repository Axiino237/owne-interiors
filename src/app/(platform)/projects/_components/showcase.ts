import type { ShowcaseItem } from "./scroll-spring-gallery";

/**
 * The hero reel for /projects — curated stills pulled from the studio's
 * project archive in `public/projects/` and re-encoded into `public/showcase/`
 * at web resolution. Ordered for contrast as you scroll: warm daylight rooms
 * alternate with the dark, lit interiors so no two neighbouring cards read
 * the same.
 *
 * `href` is optional — set it once a still has a published case study.
 */
export const showcaseItems: ShowcaseItem[] = [
  {
    src: "/nikhil/the-working-floor/working-floor-01.jpg",
    title: "Executive Boardroom & Core",
    description: "Sculpted oak column, fluted timber & black steel glazing",
    spaceType: "Office",
  },
  {
    src: "/nikhil/the-working-floor/working-floor-04.jpg",
    title: "The Open-Plan Collaboration Zone",
    description: "Ergonomic linear benches with integrated biophilic greenery",
    spaceType: "Workplace",
  },
  {
    src: "/showcase/01-living-gilded.jpg",
    title: "The Gilded Living Room",
    description: "Brass filigree, bouclé curves — Mumbai",
    spaceType: "Living",
  },
  {
    src: "/nikhil/the-working-floor/working-floor-08.jpg",
    title: "Acoustic Focus Pods & Telephone Booths",
    description: "Sound-dampened booths for private calls & deep focus",
    spaceType: "Office",
  },
  {
    src: "/nikhil/the-working-floor/working-floor-19.jpg",
    title: "The Social Breakout & Terrazzo Pantry",
    description: "Green herringbone tiles, terrazzo counters & timber raft ceilings",
    spaceType: "Commercial",
  },
  {
    src: "/nikhil/the-working-floor/working-floor-12.jpg",
    title: "Director's Corner Suite",
    description: "Custom fluted joinery, tan leather chairs & backlit display niches",
    spaceType: "Office",
  },
  {
    src: "/nikhil/the-working-floor/working-floor-03.jpg",
    title: "Acoustic Glass Conference Suite",
    description: "Smart presentation screen with ambient perimeter cove lighting",
    spaceType: "Meeting",
  },
  {
    src: "/showcase/02-lounge-neon.jpg",
    title: "After Hours Executive Lounge",
    description: "Ribbed ceiling, neon and velvet — Andheri",
    spaceType: "Hospitality",
  },
];
