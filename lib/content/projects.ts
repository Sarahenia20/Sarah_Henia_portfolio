// Personal project pages (/[locale]/projects/[key]). Text comes from each project's README on GitHub,
// written in English, French and Arabic in projects-data.json. No dates, no people's names, no team claims.
import type { Locale } from "@/lib/i18n/config"
import { earlierProjects, type EarlierKey } from "./shared"
import data from "./projects-data.json"

export type ProjectText = {
  tagline: string
  summary: string[]
  features: [string, string][]
  how: [string, string[]][]
  highlights: string[]
}

export const projectKeys = earlierProjects.map((p) => p.key) as EarlierKey[]

// Two screenshots each; the first is the one on the home page card.
export const projectShots: Record<EarlierKey, string[]> = {
  sentinelhub: ["/images/projects/sentinelhub-dashboard.png", "/images/projects/sentinelhub-scan.png"],
  taskify: ["/images/projects/taskify-dashboard.png", "/images/projects/taskify-signup.png"],
  pentaart: ["/images/projects/pentaart-gallery.png", "/images/projects/pentaart-landing.png"],
  brando: ["/images/projects/brando-landing.png", "/images/projects/brando-dashboard.png"],
  ecolink: ["/images/projects/ecolink-dashboard.png", "/images/projects/ecolink-landing.png"],
  waste2product: ["/images/projects/waste2product-projects.png", "/images/projects/waste2product-tutorials.png"],
}

export function projectText(key: EarlierKey, locale: Locale): ProjectText {
  return (data as Record<EarlierKey, Record<Locale, ProjectText>>)[key][locale]
}

export const projectLabels: Record<Locale, {
  back: string; features: string; how: string; howHint: string; highlights: string; stack: string
  code: string; demo: string; next: string; more: string
}> = {
  en: {
    back: "All projects", features: "What it does", how: "How it is built", howHint: "Click a layer to see what is in it.",
    highlights: "Worth a closer look", stack: "Stack", code: "Code on GitHub", demo: "Live demo", next: "Next project", more: "View project",
  },
  fr: {
    back: "Tous les projets", features: "Ce qu'il fait", how: "Comment il est construit", howHint: "Cliquez sur une couche pour voir son contenu.",
    highlights: "À regarder de plus près", stack: "Stack", code: "Code sur GitHub", demo: "Démo en ligne", next: "Projet suivant", more: "Voir le projet",
  },
  ar: {
    back: "كل المشاريع", features: "ماذا يفعل", how: "كيف بُني", howHint: "انقر على طبقة لترى محتواها.",
    highlights: "تفاصيل تستحق النظر", stack: "التقنيات", code: "الكود على GitHub", demo: "عرض مباشر", next: "المشروع التالي", more: "عرض المشروع",
  },
}
