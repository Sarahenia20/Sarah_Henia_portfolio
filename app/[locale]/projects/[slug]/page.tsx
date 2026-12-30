import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react"
import { isLocale, locales, siteUrl } from "@/lib/i18n/config"
import { earlierProjects, type EarlierKey } from "@/lib/content/shared"
import { projectKeys, projectLabels, projectShots, projectText } from "@/lib/content/projects"
import ProjectGallery from "@/components/project-gallery"
import ProjectLayers from "@/components/project-layers"

type Params = { locale: string; slug: string }

function isKey(value: string): value is EarlierKey {
  return (projectKeys as string[]).includes(value)
}

export function generateStaticParams() {
  return locales.flatMap((locale) => projectKeys.map((slug) => ({ locale, slug })))
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  if (!isLocale(params.locale) || !isKey(params.slug)) return {}
  const p = earlierProjects.find((x) => x.key === params.slug)!
  const text = projectText(params.slug, params.locale)
  const path = `/projects/${params.slug}`
  return {
    title: p.title,
    description: text.tagline,
    alternates: {
      canonical: `${siteUrl}/${params.locale}${path}`,
      languages: Object.fromEntries([...locales.map((l) => [l, `${siteUrl}/${l}${path}`]), ["x-default", `${siteUrl}/en${path}`]]),
    },
    openGraph: { title: `${p.title} · Sarah Henia`, description: text.tagline, url: `${siteUrl}/${params.locale}${path}`, type: "article" },
  }
}

export default function ProjectPage({ params }: { params: Params }) {
  if (!isLocale(params.locale) || !isKey(params.slug)) notFound()
  const locale = params.locale
  const key = params.slug
  const p = earlierProjects.find((x) => x.key === key)!
  const text = projectText(key, locale)
  const L = projectLabels[locale]
  const next = earlierProjects[(projectKeys.indexOf(key) + 1) % projectKeys.length]
  const Back = locale === "ar" ? ArrowRight : ArrowLeft
  const Fwd = locale === "ar" ? ArrowLeft : ArrowRight

  return (
    <article className="container relative overflow-x-clip py-12 md:py-16">
      <Link href={`/${locale}#earlier`} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
        <Back size={15} /> {L.back}
      </Link>

      <header className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-12">
        <div>
          <h1 className="text-4xl font-extrabold tracking-[-0.03em] md:text-6xl">{p.title}</h1>
          <p className="mt-5 max-w-[32ch] font-serif text-2xl italic leading-snug text-fg/90">{text.tagline}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={L.stack}>
            {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <a href={p.github} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 hover:border-fg/40">
              <Github size={15} /> {L.code}
            </a>
            {"demo" in p && p.demo && (
              <a href={p.demo} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-lg bg-blue px-4 py-2 font-semibold text-white hover:opacity-90">
                <ExternalLink size={15} /> {L.demo}
              </a>
            )}
          </div>
        </div>
        <ProjectGallery shots={projectShots[key]} title={p.title} />
      </header>

      <div className="mt-12 grid max-w-[70ch] gap-4 text-base leading-relaxed text-fg/90 md:text-lg">
        {text.summary.map((para) => <p key={para.slice(0, 30)}>{para}</p>)}
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{L.features}</h2>
        <dl className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {text.features.map(([head, body]) => (
            <div key={head} className="glass rounded-xl p-5">
              <dt className="font-semibold leading-snug">{head}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{L.how}</h2>
        <p className="mt-2 text-sm text-muted">{L.howHint}</p>
        <div className="mt-6">
          <ProjectLayers layers={text.how} label={L.how} />
        </div>
      </section>

      {text.highlights.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{L.highlights}</h2>
          <ul className="mt-6 grid max-w-[70ch] gap-4">
            {text.highlights.map((h) => (
              <li key={h.slice(0, 30)} className="border-s-2 border-violet/60 ps-4 text-base leading-relaxed">{h}</li>
            ))}
          </ul>
        </section>
      )}

      <div className="rule my-12" />

      <Link href={`/${locale}/projects/${next.key}`} className="glass group flex items-center justify-between rounded-2xl p-6 transition-colors hover:border-fg/30 md:p-8">
        <div>
          <p className="eyebrow">{L.next}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">{next.title}</p>
        </div>
        <Fwd className="text-blue transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
      </Link>
    </article>
  )
}
