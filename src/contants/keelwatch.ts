import type { Project } from "./projects";

export const keelwatch = {
  title: "Keelwatch",
  subtitle: "Connected maritime operations with traceable changes",
  role: "Independent full-stack developer",
  summary:
    "Operations teams need to keep vessel records, certificate risks, crew plans and maintenance changes connected. I built the React workflows, NestJS APIs and PostgreSQL rules, with server-enforced permissions and a shared change history.",
  stack: ["React", "TypeScript", "NestJS", "PostgreSQL", "Prisma"],
  cover: "./images/portfolio/keelwatch-overview.webp",
  coverAlt:
    "Keelwatch's Overview in the live demo: three synthetic vessels need attention because a certificate is missing, expired or expiring soon.",
  conflictCover: "./images/keelwatch-maintenance-review.png",
  conflictCoverAlt:
    "Keelwatch Maintenance rejects a stale save and compares the previous record, current values and the retained draft.",
  caseStudyUrl:
    "https://github.com/EPraz/keelwatch/blob/master/docs/flagship/CASE_STUDY.md",
  liveUrl: "https://keelwatch-chi.vercel.app/sign-in",
  repoUrl: "https://github.com/EPraz/keelwatch",
  demoUrl: "https://github.com/EPraz/keelwatch#90-second-video",
  videoSrc: "./walkthrough/keelwatch-walkthrough.mp4",
  demoNote:
    "No password needed. If nobody has used the demo recently, it can take up to a minute to start; the video plays right away.",
  transcriptUrl:
    "https://github.com/EPraz/keelwatch/blob/master/docs/flagship/PRODUCT_WALKTHROUGH.md",
  captureUrl:
    "https://github.com/EPraz/keelwatch/blob/master/docs/flagship/MAINTENANCE_JOURNEY.md",
  evidence:
    "A stale Maintenance save is rejected without losing the draft. The editor reviews newer values before saving; confirmed changes and their history commit together.",
  status: "live",
} satisfies Project & {
  coverAlt: string;
  conflictCover: string;
  conflictCoverAlt: string;
  videoSrc: string;
  demoNote: string;
  transcriptUrl: string;
  captureUrl: string;
  evidence: string;
};
