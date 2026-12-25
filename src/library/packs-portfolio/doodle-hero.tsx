"use client";

import { buildDoodleMap, type DoodleSpec } from "@/library/packs-doodles/doodle-shared";

export const DOODLE_HERO_SPECS: readonly DoodleSpec[] = [
  {
    slug: "dh-hire-me-arrow",
    name: "Hire Me Pointer Arrow",
    wide: true,
    body: [
      ["p", "M12 34 C38 8, 84 6, 122 24 C138 30, 152 28, 164 22"],
      ["p", "M148 16 L168 20 L156 36"],
      ["cf", 22, 16, 2.5],
      ["cf", 104, 8, 2],
    ],
  },
  {
    slug: "dh-available-stamp",
    name: "Available Seal Stamp",
    body: [
      ["c", 40, 40, 28],
      ["c", 40, 40, 21],
      ["cf", 40, 40, 5],
      ["l", 40, 10, 40, 16],
      ["l", 40, 64, 40, 70],
      ["l", 10, 40, 16, 40],
      ["l", 64, 40, 70, 40],
    ],
  },
  {
    slug: "dh-cursive-signature",
    name: "Cursive Signature Draw",
    wide: true,
    body: [
      ["p", "M12 32 C22 10, 34 8, 32 30 C30 42, 46 14, 58 26 C64 32, 72 18, 84 26 C92 32, 106 14, 118 28 C126 36, 144 20, 168 24"],
      ["p", "M38 40 Q100 34 162 36"],
    ],
  },
  {
    slug: "dh-waving-intro-hand",
    name: "Intro Wave Hand Big",
    body: [
      ["pf", "M28 66 L22 40 C20 34, 26 32, 28 38 L28 20 C28 14, 34 14, 34 20 L34 32 L38 14 C38 8, 44 8, 44 14 L44 32 L48 18 C50 12, 56 14, 54 20 L50 40 L58 34 C62 30, 66 36, 60 44 L48 66 Z"],
      ["p", "M14 22 Q10 30 14 40"],
      ["p", "M66 18 Q72 26 66 36"],
    ],
  },
  {
    slug: "dh-marker-double-swipe",
    name: "Hero Marker Highlight",
    wide: true,
    body: [
      ["pf", "M10 18 L170 14 L168 34 L12 36 Z"],
      ["p", "M18 26 Q90 22 162 24"],
    ],
  },
  {
    slug: "dh-taped-polaroid",
    name: "Taped Portrait Frame",
    body: [
      ["r", 14, 14, 52, 56, 3],
      ["pf", "M20 20 L60 20 L60 52 L20 52 Z"],
      ["c", 40, 32, 7],
      ["p", "M28 50 C30 42, 50 42, 52 50"],
      ["pf", "M26 8 L54 12 L52 20 L24 16 Z"],
    ],
  },
  {
    slug: "dh-dev-desk-scene",
    name: "Developer Desk Scene",
    wide: true,
    body: [
      ["r", 20, 12, 68, 28, 3],
      ["p", "M12 42 L96 42 L92 46 L16 46 Z"],
      ["p", "M42 22 L34 26 L42 30"],
      ["p", "M66 22 L74 26 L66 30"],
      ["pf", "M124 22 L154 22 L150 44 L128 44 Z"],
      ["p", "M154 26 C164 26, 164 38, 152 38"],
      ["p", "M134 16 C132 10, 138 10, 136 6"],
      ["p", "M144 16 C142 10, 148 10, 146 6"],
    ],
  },
  {
    slug: "dh-sticky-bio-card",
    name: "Sticky Note Bio",
    body: [
      ["pf", "M12 12 L68 12 L68 54 L54 68 L12 68 Z"],
      ["p", "M54 68 L54 54 L68 54"],
      ["c", 40, 12, 4],
      ["l", 22, 28, 56, 28],
      ["l", 22, 38, 52, 38],
      ["l", 22, 48, 42, 48],
    ],
  },
  {
    slug: "dh-idea-mindmap",
    name: "Notebook Idea Map",
    wide: true,
    body: [
      ["c", 34, 24, 14],
      ["l", 48, 20, 86, 12],
      ["l", 48, 24, 86, 24],
      ["l", 48, 28, 86, 36],
      ["r", 90, 6, 48, 10, 5],
      ["r", 90, 19, 60, 10, 5],
      ["r", 90, 32, 42, 10, 5],
    ],
  },
  {
    slug: "dh-rocket-banner",
    name: "Rocket Launch Banner",
    wide: true,
    body: [
      ["p", "M12 36 Q56 12 110 26"],
      ["pf", "M110 20 L154 14 L132 34 L126 24 Z"],
      ["cf", 22, 32, 2.5],
      ["cf", 42, 24, 2],
      ["cf", 66, 20, 3],
    ],
  },
  {
    slug: "dh-speech-intro",
    name: "Intro Speech Bubble",
    wide: true,
    body: [
      ["pf", "M14 8 L166 8 C170 8, 170 36, 162 36 L60 36 L42 46 L46 36 L14 36 Z"],
      ["l", 30, 18, 120, 18],
      ["l", 30, 26, 92, 26],
    ],
  },
  {
    slug: "dh-bracket-frame",
    name: "Editorial Bracket Frame",
    wide: true,
    body: [
      ["p", "M28 8 L12 8 L12 40 L28 40"],
      ["p", "M152 8 L168 8 L168 40 L152 40"],
      ["l", 48, 24, 132, 24],
    ],
  },
  {
    slug: "dh-torn-banner",
    name: "Torn Paper Ribbon",
    wide: true,
    body: [
      ["pf", "M10 12 L170 10 L166 20 L170 30 L166 40 L10 38 L14 28 L10 18 Z"],
      ["l", 28, 24, 152, 24],
    ],
  },
  {
    slug: "dh-goals-checklist",
    name: "Goals Checklist Sketch",
    body: [
      ["r", 14, 10, 52, 60, 6],
      ["p", "M24 24 L28 28 L36 20"],
      ["l", 42, 25, 58, 25],
      ["p", "M24 40 L28 44 L36 36"],
      ["l", 42, 41, 58, 41],
      ["r", 24, 52, 10, 10, 2],
      ["l", 42, 57, 54, 57],
    ],
  },
  {
    slug: "dh-award-seal",
    name: "Showcase Award Seal",
    body: [
      ["c", 40, 32, 18],
      ["pf", "M40 20 L44 28 L52 29 L46 35 L47 43 L40 39 L33 43 L34 35 L28 29 L36 28 Z"],
      ["pf", "M30 48 L24 70 L36 62 L40 70 L40 50"],
      ["pf", "M50 48 L56 70 L44 62 L40 70"],
    ],
  },
  {
    slug: "dh-timeline-squiggle",
    name: "Story Timeline Squiggle",
    wide: true,
    body: [
      ["p", "M10 24 C36 6, 56 42, 90 24 C124 6, 144 42, 170 24"],
      ["cf", 22, 20, 4],
      ["cf", 90, 24, 4.5],
      ["cf", 158, 28, 4],
    ],
  },
  {
    slug: "dh-planes-trio",
    name: "Paper Planes Trio",
    wide: true,
    body: [
      ["pf", "M12 30 L52 14 L38 36 L30 28 Z"],
      ["pf", "M72 22 L116 8 L100 32 L92 22 Z"],
      ["pf", "M130 34 L170 18 L156 40 L148 32 Z"],
    ],
  },
  {
    slug: "dh-crowned-monogram",
    name: "Crowned Crest Frame",
    body: [
      ["c", 40, 46, 22],
      ["pf", "M24 24 L28 10 L36 18 L40 8 L44 18 L52 10 L56 24 Z"],
      ["l", 30, 46, 50, 46],
    ],
  },
  {
    slug: "dh-scroll-compass",
    name: "Scroll Explore Cue",
    body: [
      ["c", 40, 32, 18],
      ["pf", "M40 18 L45 32 L40 46 L35 32 Z"],
      ["p", "M32 58 L40 68 L48 58"],
    ],
  },
  {
    slug: "dh-coffee-code",
    name: "Coffee & Code Sketch",
    wide: true,
    body: [
      ["pf", "M18 16 L54 16 L50 40 L22 40 Z"],
      ["p", "M54 20 C64 20, 64 34, 52 34"],
      ["p", "M84 16 L72 26 L84 36"],
      ["p", "M108 16 L98 38"],
      ["p", "M122 16 L134 26 L122 36"],
      ["cf", 156, 26, 5],
    ],
  },
];

export const DOODLE_HERO_PREVIEWS = buildDoodleMap(DOODLE_HERO_SPECS);
