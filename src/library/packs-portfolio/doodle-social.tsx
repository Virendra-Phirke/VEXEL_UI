"use client";

import { buildDoodleMap, type DoodleSpec } from "@/library/packs-doodles/doodle-shared";

export const DOODLE_SOCIAL_SPECS: readonly DoodleSpec[] = [
  {
    slug: "ds-whatsapp-chat",
    name: "WhatsApp Chat Doodle",
    body: [
      ["pf", "M40 12 C24 12, 12 24, 12 40 C12 46, 14 52, 17 57 L13 69 L26 65 C30 67, 35 68, 40 68 C56 68, 68 56, 68 40 C68 24, 56 12, 40 12 Z"],
      ["p", "M31 28 C28 30, 28 36, 33 43 C38 50, 44 52, 48 50 L52 46 C53 45, 52 43, 50 42 L45 40 C44 39, 42 40, 41 41 L40 43 C37 41, 35 38, 34 35 L36 33 C37 32, 37 30, 36 29 L34 27 C33 26, 32 27, 31 28 Z"],
    ],
  },
  {
    slug: "ds-facebook-stamp",
    name: "Facebook Stamp Doodle",
    body: [
      ["r", 14, 14, 52, 52, 12],
      ["p", "M44 66 L44 38 L53 38 L54 29 L44 29 L44 24 C44 21, 46 20, 49 20 L54 20 L54 14 C48 13, 35 14, 35 25 L35 29 L28 29 L28 38 L35 38 L35 66"],
    ],
  },
  {
    slug: "ds-instagram-camera",
    name: "Instagram Camera Doodle",
    body: [
      ["r", 14, 14, 52, 52, 15],
      ["c", 40, 40, 12],
      ["c", 40, 40, 7],
      ["cf", 55, 25, 3],
    ],
  },
  {
    slug: "ds-linkedin-badge",
    name: "LinkedIn Card Doodle",
    body: [
      ["r", 14, 14, 52, 52, 10],
      ["cf", 27, 27, 3],
      ["l", 27, 35, 27, 55],
      ["l", 38, 35, 38, 55],
      ["p", "M38 42 C41 35, 53 35, 53 44 L53 55"],
    ],
  },
  {
    slug: "ds-github-octo",
    name: "GitHub Mark Doodle",
    body: [
      ["pf", "M40 12 C23 12, 12 24, 12 40 C12 52, 19 63, 30 67 L30 57 C23 58, 22 52, 20 50 C18 48, 17 48, 19 47 C22 47, 24 52, 26 52 C29 53, 31 51, 32 49 C24 48, 21 43, 21 35 C21 31, 22 28, 25 25 C24 22, 24 19, 25 16 C28 16, 32 19, 34 21 C38 20, 42 20, 46 21 C48 19, 52 16, 55 16 C56 19, 56 22, 55 25 C58 28, 59 31, 59 35 C59 43, 56 48, 48 49 C50 51, 51 54, 51 58 L51 67 C62 63, 68 52, 68 40 C68 24, 57 12, 40 12 Z"],
    ],
  },
  {
    slug: "ds-x-social",
    name: "X Social Mark Doodle",
    body: [
      ["pf", "M16 14 L30 14 L43 34 L58 14 L64 14 L46 38 L66 66 L52 66 L38 44 L22 66 L16 66 L35 40 Z"],
    ],
  },
  {
    slug: "ds-youtube-play",
    name: "YouTube Screen Doodle",
    body: [
      ["r", 10, 20, 60, 40, 11],
      ["pf", "M34 31 L52 40 L34 49 Z"],
    ],
  },
  {
    slug: "ds-discord-pad",
    name: "Discord Chat Doodle",
    body: [
      ["pf", "M18 24 C28 18, 52 18, 62 24 L67 52 C60 58, 52 60, 49 60 L46 54 C42 55, 38 55, 34 54 L31 60 C28 60, 20 58, 13 52 Z"],
      ["cf", 31, 41, 4],
      ["cf", 49, 41, 4],
    ],
  },
  {
    slug: "ds-dribbble-ball",
    name: "Dribbble Ball Doodle",
    body: [
      ["c", 40, 40, 26],
      ["p", "M28 16 C42 30, 50 48, 52 65"],
      ["p", "M15 36 C34 36, 52 30, 61 21"],
      ["p", "M21 58 C32 45, 48 40, 66 43"],
    ],
  },
  {
    slug: "ds-behance-card",
    name: "Behance Mark Doodle",
    body: [
      ["r", 10, 20, 60, 40, 8],
      ["p", "M20 30 L30 30 C35 30, 35 40, 30 40 L20 40 Z"],
      ["p", "M20 40 L31 40 C36 40, 36 50, 31 50 L20 50 Z"],
      ["l", 44, 30, 58, 30],
      ["c", 51, 43, 7],
    ],
  },
  {
    slug: "ds-figma-nib",
    name: "Figma Pen Nib Doodle",
    body: [
      ["c", 31, 22, 9],
      ["c", 49, 22, 9],
      ["c", 31, 40, 9],
      ["c", 49, 40, 9],
      ["pf", "M22 58 C22 52, 27 49, 32 49 L40 49 L40 58 C40 64, 35 67, 31 67 C26 67, 22 63, 22 58 Z"],
    ],
  },
  {
    slug: "ds-gmail-envelope",
    name: "Gmail Fly Doodle",
    body: [
      ["r", 10, 22, 60, 38, 6],
      ["p", "M12 24 L40 44 L68 24"],
      ["l", 18, 22, 18, 60],
      ["l", 62, 22, 62, 60],
    ],
  },
  {
    slug: "ds-phone-ring",
    name: "Call Ring Doodle",
    body: [
      ["pf", "M22 18 C16 24, 18 38, 30 50 C42 62, 56 64, 62 58 L66 52 C67 50, 65 48, 62 46 L54 42 C52 41, 50 42, 48 44 L45 47 C40 44, 36 40, 33 35 L36 32 C38 30, 39 28, 38 26 L34 18 C32 15, 30 13, 28 14 Z"],
      ["p", "M48 16 C58 18, 64 24, 66 34"],
      ["p", "M46 24 C52 25, 56 29, 58 35"],
    ],
  },
  {
    slug: "ds-telegram-plane",
    name: "Telegram Plane Doodle",
    body: [
      ["c", 40, 40, 26],
      ["pf", "M20 40 L56 24 L49 56 L38 45 Z"],
      ["p", "M38 45 L56 24"],
    ],
  },
  {
    slug: "ds-resume-pdf",
    name: "Resume CV Doodle",
    body: [
      ["pf", "M20 12 L48 12 L60 24 L60 68 L20 68 Z"],
      ["p", "M48 12 L48 24 L60 24"],
      ["l", 28, 34, 52, 34],
      ["l", 28, 43, 52, 43],
      ["p", "M40 50 L40 62"],
      ["p", "M34 57 L40 63 L46 57"],
    ],
  },
  {
    slug: "ds-spotify-waves",
    name: "Spotify Wave Doodle",
    body: [
      ["c", 40, 40, 26],
      ["p", "M24 31 C34 26, 48 27, 56 32"],
      ["p", "M26 40 C35 36, 46 37, 53 41"],
      ["p", "M29 49 C36 46, 44 47, 50 50"],
    ],
  },
  {
    slug: "ds-twitch-bubble",
    name: "Twitch Chat Doodle",
    body: [
      ["pf", "M16 14 L64 14 L64 46 L48 60 L34 60 L26 68 L26 60 L16 60 Z"],
      ["l", 34, 28, 34, 40],
      ["l", 48, 28, 48, 40],
    ],
  },
  {
    slug: "ds-reddit-antenna",
    name: "Reddit Bot Doodle",
    body: [
      ["e", 40, 46, 22, 16],
      ["c", 20, 40, 5],
      ["c", 60, 40, 5],
      ["p", "M40 30 L45 16 L58 20"],
      ["cf", 60, 21, 3.5],
      ["cf", 32, 44, 2.5],
      ["cf", 48, 44, 2.5],
      ["p", "M32 52 Q40 58 48 52"],
    ],
  },
  {
    slug: "ds-medium-dots",
    name: "Medium Trio Doodle",
    body: [
      ["e", 24, 40, 12, 16],
      ["e", 47, 40, 6, 15],
      ["e", 61, 40, 2.5, 13],
    ],
  },
  {
    slug: "ds-codepen-cube",
    name: "CodePen Cube Doodle",
    body: [
      ["pf", "M40 12 L66 28 L66 52 L40 68 L14 52 L14 28 Z"],
      ["p", "M14 28 L40 44 L66 28"],
      ["p", "M14 52 L40 36 L66 52"],
      ["l", 40, 12, 40, 36],
      ["l", 40, 44, 40, 68],
    ],
  },
  {
    slug: "ds-hashnode-prism",
    name: "Hashnode Badge Doodle",
    body: [
      ["pf", "M40 12 L68 40 L40 68 L12 40 Z"],
      ["c", 40, 40, 10],
    ],
  },
  {
    slug: "ds-notion-cube",
    name: "Notion Note Doodle",
    body: [
      ["pf", "M16 20 L54 14 L64 22 L64 62 L24 66 L16 58 Z"],
      ["l", 24, 26, 24, 66],
      ["p", "M34 52 L34 32 L50 52 L50 32"],
    ],
  },
  {
    slug: "ds-cal-booking",
    name: "Book Call Doodle",
    body: [
      ["r", 12, 20, 56, 46, 8],
      ["l", 12, 34, 68, 34],
      ["l", 26, 12, 26, 24],
      ["l", 54, 12, 54, 24],
      ["p", "M30 48 L38 56 L52 42"],
    ],
  },
  {
    slug: "ds-map-location",
    name: "Location Pin Doodle",
    body: [
      ["pf", "M40 12 C24 12, 16 24, 16 36 C16 52, 40 68, 40 68 C40 68, 64 52, 64 36 C64 24, 56 12, 40 12 Z"],
      ["c", 40, 35, 9],
    ],
  },
];

export const DOODLE_SOCIAL_PREVIEWS = buildDoodleMap(DOODLE_SOCIAL_SPECS);
