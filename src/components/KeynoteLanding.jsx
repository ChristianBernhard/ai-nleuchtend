'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Mail,
  Menu,
  Play,
  X,
} from 'lucide-react'

const inquiryHref =
  'mailto:christianbernhard089@gmail.com?subject=Anfrage%20Keynote%20oder%20Impulsvortrag'

const stages = [
  {
    title: 'Where AI Meets the German Mittelstand',
    eyebrow: 'Keynote · TUM AI@Strategy',
    meta: 'München · 2026',
    image: '/speaking/tum-ai-strategy-keynote.jpg',
    href: 'https://www.youtube.com/watch?v=Xw2am7PWjnQ',
    action: 'Keynote ansehen',
  },
  {
    title: 'From Bits to Bots',
    eyebrow: 'Physical AI · CANCOM × NVIDIA',
    meta: 'Berlin · 2026',
    image: '/speaking/physical-ai-bits-to-bots.jpg',
    href: 'https://www.christian-bernhard.com/about?role=cancom&chapter=keynotes',
    action: 'Session entdecken',
  },
  {
    title: 'AI & IoT: vom Use Case zur Produktion',
    eyebrow: 'Main Stage · Sales Conference',
    meta: 'Berlin · 2026',
    image: '/speaking/cancom-sales-conference-ai-iot.jpg',
    href: 'https://www.christian-bernhard.com/about?role=cancom&chapter=keynotes',
    action: 'Session entdecken',
  },
  {
    title: 'Vom Prompt zur produktiven Organisation',
    eyebrow: 'Opening Keynote · CANCOM Live',
    meta: 'Fünf Städte · 2026',
    image: '/speaking/cancom-live-ai-2026.jpg',
    href: 'https://www.christian-bernhard.com/about?role=cancom&chapter=keynotes',
    action: 'Keynote entdecken',
  },
  {
    title: 'Generative AI im Executive Room',
    eyebrow: 'Private Session · Christian Wulff',
    meta: 'Zweitägiges Format · 2024',
    image: '/speaking/christian-wulff-ai-workshop.jpg',
    href: 'https://www.christian-bernhard.com/speaking/01-12-2024-wulff',
    action: 'Session ansehen',
  },
]

const topics = [
  {
    label: 'Strategie',
    title: 'AI Strategy ohne Buzzwords.',
    copy: 'Was Unternehmen jetzt wirklich entscheiden müssen: Use Cases, Wertbeitrag, Infrastruktur und die Fähigkeiten, die aus Pilotprojekten belastbare Systeme machen.',
    suitedFor: 'Vorstände, Leadership-Teams, Strategiekonferenzen',
  },
  {
    label: 'Umsetzung',
    title: 'Vom Copilot zum steuerbaren Agenten.',
    copy: 'Wie aus generativer AI produktive Arbeit wird – mit klaren Rollen, Evaluation, Governance und einem Operating Model, das Innovation nicht ausbremst.',
    suitedFor: 'Transformation, Fachbereiche, Digital- und AI-Teams',
  },
  {
    label: 'Frontier',
    title: 'Physical AI: From Bits to Bots.',
    copy: 'Warum Robotics gerade skaliert: Three-Computer Architecture, Simulation, synthetische Daten und die Verbindung von digitalen Modellen mit der physischen Welt.',
    suitedFor: 'Industrie, Innovation, Technologie-Konferenzen',
  },
]

const formats = [
  {
    time: '20–30 Min.',
    title: 'Executive Impuls',
    copy: 'Eine Idee, präzise zugespitzt. Für Auftakte, Leadership-Offsites und Momente, in denen ein Raum schnell auf denselben Stand kommen muss.',
  },
  {
    time: '45–60 Min.',
    title: 'Conference Keynote',
    copy: 'Eine visuelle, pointierte Reise von Technologie zu Strategie – zugeschnitten auf Publikum, Branche und den Kontext Ihres Events.',
    featured: true,
  },
  {
    time: '90 Min.–½ Tag',
    title: 'Executive Session',
    copy: 'Keynote, Diskussion und konkrete Arbeit am eigenen Kontext. Für kleinere Räume, in denen aus Inspiration Entscheidungen werden sollen.',
  },
]

const organisations = [
  'TUM AI@Strategy',
  'CANCOM Live',
  'NVIDIA × CANCOM',
  'Beck Akademie',
  'ERGO',
  'Expedia',
  'KVB',
]

function Wordmark({ light = false }) {
  return (
    <span className="flex items-center gap-3" aria-label="AInleuchtend">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10">
        <span className="h-2.5 w-2.5 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.9)]" />
      </span>
      <span
        className={`text-sm font-semibold uppercase tracking-[0.19em] ${
          light ? 'text-white' : 'text-slate-950'
        }`}
      >
        <span className="text-blue-500">AI</span>nleuchtend
      </span>
    </span>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [
    ['Keynotes', '#keynotes'],
    ['Themen', '#themen'],
    ['Formate', '#formate'],
    ['Über Christian', '#speaker'],
  ]

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[90rem] items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <Link href="#top" className="relative z-50">
          <Wordmark light />
        </Link>

        <nav className="hidden items-center gap-8 rounded-full border border-white/10 bg-white/[0.06] px-6 py-3 text-sm text-white/70 backdrop-blur-xl lg:flex">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="transition hover:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href={inquiryHref}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
          >
            Vortrag anfragen
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="border-white/15 relative z-50 flex h-11 w-11 items-center justify-center rounded-full border bg-white/[0.08] text-white backdrop-blur lg:hidden"
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-4 rounded-3xl border border-white/10 bg-[#08111f]/95 p-6 shadow-2xl backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 text-lg text-white last:border-0"
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link
            href={inquiryHref}
            className="mt-5 flex items-center justify-center rounded-full bg-blue-500 px-5 py-3.5 font-semibold text-white"
          >
            Vortrag anfragen
          </Link>
        </div>
      )}
    </header>
  )
}

function PlayButton({ className = '' }) {
  return (
    <span
      className={`border-white/45 bg-slate-950/35 flex h-16 w-16 items-center justify-center rounded-full border text-white shadow-2xl backdrop-blur-md transition group-hover:scale-105 group-hover:bg-blue-500 ${className}`}
    >
      <Play className="ml-1 h-6 w-6 fill-current" />
    </span>
  )
}

function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden bg-[#07111f] pb-16 pt-32 text-white sm:pt-36 lg:flex lg:items-center lg:pb-20 lg:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_30%,rgba(37,99,235,0.23),transparent_34%),radial-gradient(circle_at_8%_88%,rgba(14,165,233,0.1),transparent_28%)]" />
      <div className="ain-grid opacity-35 pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#07111f] to-transparent" />

      <div className="relative mx-auto grid w-full max-w-[90rem] gap-14 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-12 lg:px-12">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-blue-300">
            <span className="h-px w-8 bg-blue-400" />
            Keynotes · Impulse · Executive Sessions
          </p>
          <h1 className="text-balance mt-8 font-display text-[3.9rem] font-medium leading-[0.92] tracking-[-0.04em] sm:text-[5.8rem] lg:text-[6.35rem]">
            KI verstehen.
            <span className="mt-2 block bg-gradient-to-r from-blue-300 via-blue-500 to-cyan-300 bg-clip-text text-transparent">
              Wandel gestalten.
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
            Christian Nicolussi bringt technische Tiefe, strategische Relevanz
            und echte Umsetzungserfahrung auf die Bühne – für Organisationen,
            die AI nicht nur beobachten, sondern voranbringen.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href={inquiryHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-6 py-3.5 font-semibold text-white shadow-[0_12px_40px_-14px_rgba(37,99,235,0.9)] transition hover:bg-blue-400"
            >
              Keynote anfragen
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="https://www.youtube.com/watch?v=Xw2am7PWjnQ"
              target="_blank"
              rel="noopener noreferrer"
              className="border-white/15 inline-flex items-center justify-center gap-2 rounded-full border bg-white/[0.04] px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              <Play className="h-4 w-4 fill-current" />
              Featured Keynote
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
            <span>Deutsch & Englisch</span>
            <span className="hidden text-slate-700 sm:inline">·</span>
            <span>München · international</span>
            <span className="hidden text-slate-700 sm:inline">·</span>
            <span>20 Minuten bis Halbtag</span>
          </div>
        </div>

        <div className="relative lg:-mr-24 xl:-mr-32">
          <div className="pointer-events-none absolute -inset-10 bg-blue-500/10 blur-3xl" />
          <Link
            href="https://www.youtube.com/watch?v=Xw2am7PWjnQ"
            target="_blank"
            rel="noopener noreferrer"
            className="border-white/15 group relative block overflow-hidden rounded-[2rem] border bg-slate-900 shadow-[0_35px_100px_-40px_rgba(37,99,235,0.75)]"
          >
            <div className="relative aspect-video">
              <Image
                src="/speaking/tum-ai-strategy-keynote.jpg"
                alt="Where AI Meets the German Mittelstand – Keynote an der TU München"
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-[1.012]"
              />
              <span className="from-[#07111f]/55 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
              <PlayButton className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
              <span className="border-white/15 absolute bottom-5 left-5 rounded-full border bg-black/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur-md sm:bottom-7 sm:left-7">
                Watch the keynote · 18 min
              </span>
            </div>
          </Link>

          <div className="relative -mt-1 grid grid-cols-3 divide-x divide-white/10 rounded-b-[1.5rem] border border-t-0 border-white/10 bg-white/[0.055] px-4 py-5 backdrop-blur-xl sm:px-7">
            {[
              ['100+', 'Vorträge & Workshops'],
              ['10.000+', 'Zuhörende'],
              ['DE · EN', 'Bühnen & Executive Rooms'],
            ].map(([value, label]) => (
              <div key={label} className="px-3 first:pl-0 last:pr-0 sm:px-6">
                <p className="text-lg font-semibold text-white sm:text-2xl">
                  {value}
                </p>
                <p className="mt-1 text-[0.7rem] leading-4 text-slate-400 sm:text-xs">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProofLine() {
  return (
    <section className="border-y border-slate-200 bg-white py-7">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-4 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Ausgewählte Bühnen & Räume
        </p>
        <div className="hidden h-px flex-1 bg-slate-200 lg:block" />
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
          {organisations.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturedKeynote() {
  return (
    <section id="keynotes" className="bg-white py-24 text-slate-950 sm:py-32">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-20 lg:px-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">
            Featured Keynote · TUM AI@Strategy
          </p>
          <h2 className="text-balance mt-5 font-display text-5xl font-medium leading-[0.96] tracking-[-0.035em] sm:text-6xl">
            Wenn AI-Strategie auf den deutschen Mittelstand trifft.
          </h2>
          <p className="mt-7 text-lg leading-8 text-slate-600">
            Eine Keynote über Use Cases, Wertbeitrag und Infrastruktur – und
            darüber, wie Unternehmen zwischen AI-Hype und echter
            Wettbewerbsfähigkeit unterscheiden.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              'Technologie verständlich, ohne sie zu vereinfachen',
              'Strategische Relevanz statt Feature-Show',
              'Konkrete Bilder, die im Raum hängen bleiben',
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-slate-700"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-[2rem] bg-[#07111f] p-2 shadow-[0_28px_80px_-38px_rgba(15,23,42,0.45)]">
          <div className="relative aspect-video overflow-hidden rounded-[1.55rem]">
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube-nocookie.com/embed/Xw2am7PWjnQ?rel=0"
              title="Where AI Meets the German Mittelstand – TUM AI Strategy Keynote"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function Topics() {
  return (
    <section
      id="themen"
      className="relative overflow-hidden bg-[#07111f] py-24 text-white sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,0.17),transparent_28%)]" />
      <div className="relative mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-300">
              Signature Topics
            </p>
            <h2 className="text-balance mt-5 max-w-xl font-display text-5xl font-medium leading-[0.96] tracking-[-0.035em] sm:text-6xl">
              Relevanz beginnt mit der richtigen Frage.
            </h2>
          </div>
          <p className="max-w-2xl self-end text-lg leading-8 text-slate-300 lg:justify-self-end">
            Kein Vortrag von der Stange. Jedes Thema wird auf Anlass, Publikum
            und die eine Perspektive zugeschnitten, die nach dem Event im Raum
            bleiben soll.
          </p>
        </div>

        <div className="mt-16 divide-y divide-white/10 border-y border-white/10">
          {topics.map((topic) => (
            <article
              key={topic.title}
              className="group grid gap-5 py-9 transition sm:py-12 lg:grid-cols-[0.25fr_0.85fr_1fr] lg:gap-12"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                {topic.label}
              </p>
              <h3 className="font-display text-3xl font-medium leading-tight sm:text-4xl">
                {topic.title}
              </h3>
              <div>
                <p className="leading-7 text-slate-300">{topic.copy}</p>
                <p className="mt-5 text-xs uppercase tracking-[0.16em] text-slate-500">
                  Ideal für · {topic.suitedFor}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function StageGallery() {
  const [active, setActive] = useState(0)
  const stage = stages[active]
  const select = (index) => setActive((index + stages.length) % stages.length)

  return (
    <section className="overflow-hidden bg-slate-100 py-24 text-slate-950 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">
              Selected Stages
            </p>
            <h2 className="text-balance mt-5 max-w-3xl font-display text-5xl font-medium leading-[0.96] tracking-[-0.035em] sm:text-6xl">
              Große Bühne. Kleiner Raum. Gleiche Präzision.
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => select(active - 1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
              aria-label="Vorherige Bühne"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => select(active + 1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
              aria-label="Nächste Bühne"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <Link
          href={stage.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative mt-12 block overflow-hidden rounded-[2rem] bg-slate-950 shadow-[0_28px_80px_-42px_rgba(15,23,42,0.55)]"
        >
          <div className="relative aspect-[16/10] sm:aspect-video">
            <Image
              key={stage.image}
              src={stage.image}
              alt={stage.title}
              fill
              sizes="(min-width: 1024px) 1280px, 100vw"
              className="object-cover transition duration-700 group-hover:scale-[1.01]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-5 p-6 text-white sm:flex-row sm:items-end sm:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
                  {stage.eyebrow}
                </p>
                <h3 className="mt-3 max-w-4xl font-display text-3xl font-medium leading-tight sm:text-5xl">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm text-white/60">{stage.meta}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold">
                {stage.action}
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </Link>

        <div className="mt-5 grid grid-cols-5 gap-2 sm:gap-3">
          {stages.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => select(index)}
              className={`group relative aspect-video overflow-hidden rounded-lg ring-offset-2 ring-offset-slate-100 transition sm:rounded-xl ${
                index === active
                  ? 'ring-2 ring-blue-500'
                  : 'opacity-55 hover:opacity-90'
              }`}
              aria-label={`${item.title} anzeigen`}
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="20vw"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-black/10" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function Formats() {
  return (
    <section id="formate" className="bg-white py-24 text-slate-950 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">
              Formate
            </p>
            <h2 className="text-balance mt-5 font-display text-5xl font-medium leading-[0.96] tracking-[-0.035em] sm:text-6xl">
              Gebaut für den Moment, der etwas auslösen soll.
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-slate-600 lg:justify-self-end">
            Von der prägnanten Eröffnung bis zum vertraulichen Leadership-Raum.
            Inhalt, Dramaturgie und Flughöhe werden auf Ihr Publikum abgestimmt.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {formats.map((format) => (
            <article
              key={format.title}
              className={`relative rounded-[1.75rem] border p-7 sm:p-8 ${
                format.featured
                  ? 'border-blue-500 bg-[#07111f] text-white shadow-[0_25px_70px_-35px_rgba(37,99,235,0.65)]'
                  : 'border-slate-200 bg-slate-50 text-slate-950'
              }`}
            >
              <p
                className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                  format.featured ? 'text-blue-300' : 'text-blue-600'
                }`}
              >
                {format.time}
              </p>
              <h3 className="mt-12 font-display text-3xl font-medium">
                {format.title}
              </h3>
              <p
                className={`mt-5 leading-7 ${
                  format.featured ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {format.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function SpeakerProfile() {
  return (
    <section
      id="speaker"
      className="overflow-hidden bg-[#07111f] py-24 text-white sm:py-32"
    >
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-20 lg:px-12">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900 sm:aspect-[5/6]">
            <Image
              src="/speaking/beck-akademie-panel-discussion.jpeg"
              alt="Christian Nicolussi bei einer Paneldiskussion"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[86%_center]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#07111f]/50 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-5 -right-3 max-w-[15rem] rounded-2xl border border-white/10 bg-white/[0.08] p-5 backdrop-blur-xl sm:right-7 sm:max-w-xs">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              Perspektive
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-200">
              Technische Tiefe eines Informatikers. Operative Realität eines AI
              Team Leaders. Klarheit eines erfahrenen Speakers.
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-300">
            Christian Nicolussi
          </p>
          <h2 className="text-balance mt-5 font-display text-5xl font-medium leading-[0.96] tracking-[-0.035em] sm:text-6xl">
            Kein Beobachter der AI-Transformation.
          </h2>
          <p className="mt-8 text-lg leading-8 text-slate-300">
            Christian leitet AI-Teams, entwickelt Enterprise-AI-Lösungen und
            begleitet Organisationen von der ersten Idee bis zum produktiven
            System. Auf der Bühne verbindet er diese Umsetzungserfahrung mit
            einem M. Sc. in Informatik und der Fähigkeit, komplexe Technologie
            auf den Punkt zu bringen.
          </p>
          <div className="mt-9 grid gap-5 border-y border-white/10 py-7 sm:grid-cols-3">
            {[
              ['Team Leader AI', 'CANCOM'],
              ['M. Sc.', 'Informatik'],
              ['100+', 'Talks & Workshops'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-2xl text-white">{value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-slate-500">
                  {label}
                </p>
              </div>
            ))}
          </div>
          <Link
            href="https://www.christian-bernhard.com/speaking"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 border-b border-blue-400 pb-1 text-sm font-semibold text-white transition hover:text-blue-300"
          >
            Vollständiges Speaker-Profil
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function OriginStory() {
  return (
    <section className="bg-[#f3f6fb] py-24 text-slate-950 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">
              Wie alles begann · AInleuchtend seit 2023
            </p>
            <h2 className="text-balance mt-5 font-display text-5xl font-medium leading-[0.96] tracking-[-0.035em] sm:text-6xl">
              Bevor die Bühnen größer wurden, wurde die Erklärung besser.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-slate-600 lg:pt-8">
            <p>
              AI ist eine der prägendsten Technologien unserer Zeit. Deshalb
              sollte ihr Verständnis nicht von Jobtitel, Alter oder technischem
              Hintergrund abhängen. Mit AInleuchtend begann Christian, AI in
              Schulen, Bibliotheken, Abendveranstaltungen und Seniorengruppen
              verständlich zu machen.
            </p>
            <p>
              Diese Räume waren die beste Schule für jede spätere Keynote: Wer
              Menschen wirklich erreichen will, muss Komplexität beherrschen –
              und dann den Mut haben, sie klar auszudrücken. Genau dieses
              Prinzip gilt heute vom Bürgerdialog bis zum Executive Room.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
          <figure className="group">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-slate-200">
              <Image
                src="/speaking/ai-for-seniors.jpg"
                alt="AI-Einführung für Seniorinnen und Senioren in Krailling"
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-[1.015]"
              />
            </div>
            <figcaption className="mt-3 text-sm text-slate-500">
              AI-Einführung für Seniorinnen und Senioren · Bibliothek Krailling
            </figcaption>
          </figure>
          <figure className="group md:pt-20">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-slate-200">
              <Image
                src="/speaking/ai-intuition-evening-lecture.jpg"
                alt="Abendvortrag über AI-Intuition"
                fill
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-[1.015]"
              />
            </div>
            <figcaption className="mt-3 text-sm text-slate-500">
              „Puppy or muffin?“ · AI-Intuition im Abendvortrag
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section
      id="kontakt"
      className="relative overflow-hidden bg-blue-600 py-24 text-white sm:py-32"
    >
      <div className="pointer-events-none absolute -right-32 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-12 top-1/2 h-[22rem] w-[22rem] -translate-y-1/2 rounded-full border border-white/10" />
      <div className="relative mx-auto grid max-w-[90rem] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-100">
            Ihr nächster Raum
          </p>
          <h2 className="text-balance mt-5 max-w-4xl font-display text-5xl font-medium leading-[0.94] tracking-[-0.035em] sm:text-7xl">
            Was soll Ihr Publikum am nächsten Tag anders sehen?
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-blue-100">
            Schicken Sie Anlass, Publikum, Termin und gewünschte Wirkung. Daraus
            entsteht ein Format, das zu Ihrem Event passt – nicht umgekehrt.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:items-end">
          <Link
            href={inquiryHref}
            className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-slate-950 shadow-xl transition hover:bg-blue-50"
          >
            <Mail className="h-5 w-5" />
            Gespräch anfragen
          </Link>
          <a
            href="tel:+491778028796"
            className="text-sm text-blue-100 hover:text-white"
          >
            +49 177 8028796
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#07111f] text-white">
      <div className="mx-auto max-w-[90rem] px-5 py-12 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10 sm:flex-row sm:items-center sm:justify-between">
          <Wordmark light />
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
            <Link
              href="https://www.christian-bernhard.com"
              target="_blank"
              className="hover:text-white"
            >
              Portfolio
            </Link>
            <Link
              href="https://www.linkedin.com/company/ainleuchtend"
              target="_blank"
              className="hover:text-white"
            >
              LinkedIn
            </Link>
            <Link
              href="https://www.youtube.com/watch?v=Xw2am7PWjnQ"
              target="_blank"
              className="hover:text-white"
            >
              YouTube
            </Link>
            <Link href="/imprint" className="hover:text-white">
              Impressum
            </Link>
            <Link href="/dataprotection" className="hover:text-white">
              Datenschutz
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} AInleuchtend · Christian Nicolussi
          </p>
          <p>
            Keynotes, Impulse & Executive Sessions über Artificial Intelligence
          </p>
        </div>
      </div>
    </footer>
  )
}

export function KeynoteLanding() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProofLine />
        <FeaturedKeynote />
        <Topics />
        <StageGallery />
        <Formats />
        <SpeakerProfile />
        <OriginStory />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
