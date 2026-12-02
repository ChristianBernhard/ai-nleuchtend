import Image from 'next/image'
import Link from 'next/link'

const inquiryHref =
  'mailto:christianbernhard089@gmail.com?subject=Anfrage%20Keynote%20oder%20Impulsvortrag'

const stageHighlights = [
  {
    title: 'Physical AI: From Bits to Bots',
    meta: 'NVIDIA · Berlin',
    image: '/speaking/physical-ai-bits-to-bots.jpg',
    href: 'https://www.christian-nicolussi.com/about?role=cancom&chapter=keynotes',
  },
  {
    title: 'Vom Prompt zur produktiven Organisation',
    meta: 'Opening Keynote · CANCOM Live · 5 Städte',
    image: '/speaking/cancom-live-ai-2026.jpg',
    href: 'https://www.christian-nicolussi.com/about?role=cancom&chapter=keynotes',
  },
  {
    title: 'Where AI Meets the German Mittelstand',
    meta: 'Keynote · TU München · AI@Strategy',
    image: '/speaking/tum-ai-strategy-keynote.jpg',
    href: 'https://www.youtube.com/watch?v=Xw2am7PWjnQ',
  },
]

const questions = [
  {
    label: 'Agentic AI',
    title: 'Was wird autonom – und was bleibt menschliche Verantwortung?',
    copy: 'Fähigkeiten, Grenzen und der Weg von ersten Agents zu belastbaren Prozessen.',
  },
  {
    label: 'AI-Infrastruktur',
    title: 'Cloud, On-Premise oder souveräner AI-Stack?',
    copy: 'Wie Performance, Kontrolle, Datenschutz und Kosten zu einer tragfähigen Architektur werden.',
  },
  {
    label: 'Next Wave',
    title: 'Was kommt nach dem Copilot?',
    copy: 'Multimodale Systeme, Physical AI und die Entwicklungen, die strategisch wirklich zählen.',
  },
  {
    label: 'Transformation',
    title: 'Wie wird aus einem Pilot eine produktive Organisation?',
    copy: 'Evaluation, Governance und Operating Models für dauerhaft wirksame AI-Fähigkeiten.',
  },
]

const audiences = [
  {
    eyebrow: 'Konferenzen & Kundenevents',
    title: 'Opening & Main Stage',
    copy: 'Eine Keynote, über die nach dem Event noch gesprochen wird – visuell, fundiert und mit klarer Haltung.',
    image: '/speaking/cancom-live-main-stage.jpg',
    meta: '45–60 Minuten · DE / EN',
  },
  {
    eyebrow: 'Leadership & Vorstand',
    title: 'Executive Workshops',
    copy: 'Kleine Runde, große Entscheidungen: Impuls, Diskussion und Arbeit am eigenen Kontext.',
    image: '/speaking/christian-wulff-executive-workshop.jpg',
    meta: '90 Minuten bis 2 Tage · Vertraulich',
  },
  {
    eyebrow: 'Belegschaft & Verbände',
    title: 'Impulse für alle',
    copy: 'AI verstehen, ohne Informatik studiert zu haben – für Mitarbeiterevents, Verbände und Bildungstage.',
    image: '/speaking/executive-ai-workshop.jpg',
    meta: '20–30 Minuten · Individuell',
  },
]

const logoItems = [
  { label: 'CANCOM', image: '/logos/cancom.svg' },
  { label: 'NVIDIA', image: '/logos/nvidia.png' },
  { label: 'TUM', image: '/logos/tum.png' },
  { label: 'ERGO', image: '/logos/ergo.png' },
  { label: 'Expedia', image: '/logos/expedia.png' },
  { label: 'KVB', image: '/logos/kvb.png' },
  { label: 'HP Medizintechnik', image: '/logos/hpmedizin.png' },
  { label: 'Beck Akademie', image: '/logos/beck-akademie.png' },
  { label: 'Wulff & Coll.', image: '/logos/wulff-removebg-preview.png' },
  { label: 'Stadt Landau', image: '/logos/stadt-landau.png' },
]

function SectionLabel({ children }) {
  return (
    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-blue-400">
      {children}
    </p>
  )
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex h-20 max-w-[92rem] items-center justify-between px-5 sm:h-24 sm:px-8 lg:px-12">
        <Link href="#top" aria-label="AInleuchtend Startseite">
          <Image
            src="/LogoWhite.svg"
            alt="AInleuchtend"
            width={180}
            height={35}
            priority
            className="h-auto w-[9.5rem] sm:w-[10.5rem]"
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          <Link href="#buehnen" className="transition hover:text-white">
            Keynotes
          </Link>
          <Link href="#themen" className="transition hover:text-white">
            Themen
          </Link>
          <Link href="#formate" className="transition hover:text-white">
            Formate
          </Link>
          <Link href="#speaker" className="transition hover:text-white">
            Über Christian
          </Link>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[760px] items-end overflow-hidden bg-[#090a0d] text-white sm:min-h-[820px] lg:min-h-[880px]"
    >
      <Image
        src="/speaking/hero-keynote-stage.jpg"
        alt="Christian Nicolussi auf der Bühne der CANCOM Sales Conference"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[63%_15%] brightness-125 saturate-150"
      />
      <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,7,10,0.96)_0%,rgba(6,7,10,0.82)_32%,rgba(6,7,10,0.18)_48%,rgba(6,7,10,0.03)_64%,rgba(6,7,10,0.06)_100%)]" />
      <span className="absolute inset-0 bg-[linear-gradient(0deg,rgba(6,7,10,0.82)_0%,transparent_22%,rgba(6,7,10,0.12)_100%)]" />

      <div className="relative mx-auto w-full max-w-[92rem] px-5 pb-16 pt-36 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="max-w-[48rem]">
          <SectionLabel>Keynote Speaker · Künstliche Intelligenz</SectionLabel>
          <h1 className="mt-7 text-[3.5rem] font-semibold leading-[0.87] tracking-[-0.065em] sm:text-[5.6rem] lg:text-[6.9rem] xl:text-[7.8rem]">
            Künstliche
            <span className="block">Intelligenz.</span>
            <span className="mt-3 block tracking-[-0.04em]">
              <span className="font-sans text-[0.92em] font-semibold not-italic text-blue-400">
                AI
              </span>
              <span className="font-display text-[1.04em] font-medium italic text-white">
                nleuchtend.
              </span>
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-white/70 sm:text-xl sm:leading-9">
            Keynotes und Executive Workshops von Christian Nicolussi – für
            Unternehmen, die AI nicht nur verstehen, sondern über sie
            entscheiden müssen.
          </p>
          <Link
            href="#buehnen"
            className="group mt-10 inline-flex items-center gap-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/50 transition hover:text-white"
          >
            <span className="bg-white/35 h-px w-10 transition group-hover:w-14 group-hover:bg-blue-400" />
            Ausgewählte Auftritte
          </Link>
        </div>
      </div>
    </section>
  )
}

function StageHighlights() {
  return (
    <section id="buehnen" className="bg-[#0b0c0f] py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
        <div>
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-3">
            <SectionLabel>Ausgewählte Auftritte</SectionLabel>
            <h2 className="text-4xl font-semibold leading-none tracking-[-0.045em] sm:text-5xl">
              Auf vielen Bühnen.
            </h2>
          </div>
          <p className="mt-5 max-w-4xl font-display text-xl italic leading-8 text-white/50 sm:text-2xl">
            Von Agentic AI bis Physical AI: unterschiedliche Räume, dieselbe
            Aufgabe – technische Komplexität in eine klare Geschichte zu
            übersetzen.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {stageHighlights.map((stage) => (
            <article key={stage.title}>
              <Link
                href={stage.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[16/10] overflow-hidden rounded-[1.1rem] bg-white/5"
                aria-label={`${stage.title} ansehen`}
              >
                <Image
                  src={stage.image}
                  alt={stage.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-0 ring-1 ring-inset ring-white/10" />
              </Link>
              <h3 className="mt-5 text-xl font-semibold leading-snug tracking-[-0.025em]">
                {stage.title}
              </h3>
              <p className="mt-2 text-xs uppercase tracking-[0.13em] text-white/40">
                {stage.meta}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function LogoMarquee() {
  return (
    <section
      aria-label="Ausgewählte Bühnen und Organisationen"
      className="overflow-hidden border-y border-white/10 bg-[#0b0c0f] py-10 text-white"
    >
      <div className="mx-auto flex max-w-[92rem] items-center gap-8 px-5 sm:px-8 lg:px-12">
        <p className="hidden shrink-0 text-xs font-semibold uppercase tracking-[0.17em] text-white/30 sm:block">
          Bühnen & Organisationen
        </p>
        <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="logo-marquee-track flex w-max">
            {[0, 1].map((group) => (
              <div
                key={group}
                aria-hidden={group === 1}
                className="logo-marquee-group flex shrink-0 items-center gap-16 pr-16 sm:gap-24 sm:pr-24"
              >
                {logoItems.map((item) =>
                  item.image ? (
                    <Image
                      key={`${group}-${item.label}`}
                      src={item.image}
                      alt={group === 0 ? item.label : ''}
                      width={190}
                      height={64}
                      className="max-h-11 w-auto max-w-[11rem] object-contain opacity-60 brightness-0 grayscale invert"
                    />
                  ) : (
                    <span
                      key={`${group}-${item.label}`}
                      className="whitespace-nowrap text-xl font-semibold tracking-[-0.03em] text-white/50"
                    >
                      {item.label}
                    </span>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturedKeynote() {
  return (
    <section className="bg-[#0b0c0f] pb-24 text-white sm:pb-32">
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
        <div className="border-white/15 border-t pt-14">
          <h2 className="whitespace-nowrap text-[1.85rem] font-semibold leading-[0.95] tracking-[-0.055em] min-[430px]:text-4xl sm:text-5xl lg:text-[4.25rem] xl:text-[4.8rem]">
            Erst ansehen. <span className="text-white/25">Dann buchen.</span>
          </h2>
          <p className="text-white/55 mt-6 max-w-5xl font-display text-xl italic leading-8 sm:text-2xl sm:leading-9">
            AI@Strategy Conference, TU München · Oktober 2026. Christian
            Nicolussi zeigt, wie Unternehmen AI vom Use Case bis zum produktiven
            Stack denken – von Infrastruktur, Modellen und Inference bis
            Storage, Security, Agent-Kosten und lokalem Hosting.
          </p>
        </div>

        <Link
          href="https://www.youtube.com/watch?v=Xw2am7PWjnQ"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative mt-12 block aspect-[16/9] overflow-hidden rounded-[1.4rem] bg-white/5"
          aria-label="Where AI Meets the German Mittelstand auf YouTube ansehen"
        >
          <Image
            src="/speaking/tum-ai-strategy-keynote.jpg"
            alt="Where AI Meets the German Mittelstand – Keynote an der TU München"
            fill
            priority
            sizes="(min-width: 1536px) 1400px, 100vw"
            className="object-cover transition duration-700 group-hover:scale-[1.012]"
          />
          <span className="group-hover:bg-black/15 absolute inset-0 bg-black/5 transition" />
          <span className="bg-black/35 absolute bottom-6 left-6 flex h-14 w-14 items-center justify-center rounded-full border border-white/50 backdrop-blur sm:bottom-9 sm:left-9 sm:h-16 sm:w-16">
            <span className="ml-1 block h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-white" />
          </span>
        </Link>
      </div>
    </section>
  )
}

function Topics() {
  return (
    <section id="themen" className="bg-[#0b0c0f] py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.45fr] lg:items-end lg:gap-20">
          <div>
            <SectionLabel>Aktuelle Themen</SectionLabel>
            <h2 className="mt-6 max-w-5xl break-normal text-[2.65rem] font-semibold leading-[0.94] tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]">
              Die Fragen hinter den nächsten Entscheidungen.
            </h2>
          </div>
          <p className="max-w-lg text-lg leading-8 text-white/50 lg:justify-self-end">
            Kein Vortrag von der Stange. Ausgangspunkt ist die Frage, die für
            Ihr Publikum gerade wirklich relevant ist – belegt auf echten
            Bühnen.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.05fr_0.75fr] lg:items-start lg:gap-16">
          <div className="border-white/15 border-t">
            {questions.map((question, index) => (
              <article
                key={question.title}
                className="border-white/15 grid grid-cols-[2.75rem_1fr] gap-4 border-b py-8 sm:grid-cols-[3.25rem_1fr] sm:gap-6 sm:py-9"
              >
                <span className="pt-1 text-sm font-semibold tabular-nums text-blue-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.17em] text-white/40">
                    {question.label}
                  </span>
                  <h3 className="mt-3 max-w-4xl font-display text-3xl font-medium leading-[1.05] text-white sm:text-4xl lg:text-[2.65rem]">
                    {question.title}
                  </h3>
                  <p className="mt-4 max-w-2xl leading-7 text-white/50">
                    {question.copy}
                  </p>
                </div>
              </article>
            ))}
            <p className="text-white/35 mt-7 max-w-2xl text-sm leading-6">
              Oder ein ganz eigener Themenwunsch: Inhalt, Beispiele und Flughöhe
              werden auf Publikum und Anlass zugeschnitten.
            </p>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/5 lg:sticky lg:top-8">
            <Image
              src="/speaking/topic-agentic-ai.jpg"
              alt="Christian Nicolussi auf der Bühne der AI@Strategy Conference"
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
            <span className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Audiences() {
  return (
    <section id="formate" className="bg-[#0b0c0f] py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <SectionLabel>Formate</SectionLabel>
            <h2 className="mt-6 text-5xl font-semibold leading-[0.94] tracking-[-0.05em] sm:text-7xl">
              Für wen.
            </h2>
          </div>
          <p className="text-white/35 text-xs font-semibold uppercase tracking-[0.16em]">
            Drei Räume · ein Anspruch
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {audiences.map((audience) => (
            <article
              key={audience.title}
              className="group relative min-h-[34rem] overflow-hidden rounded-[1.2rem] bg-white/5"
            >
              <Image
                src={audience.image}
                alt={audience.title}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-[1.015]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
              <span className="absolute inset-0 ring-1 ring-inset ring-white/10" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-300">
                  {audience.eyebrow}
                </p>
                <h3 className="mt-4 text-3xl font-semibold tracking-[-0.035em]">
                  {audience.title}
                </h3>
                <p className="text-white/65 mt-4 leading-7">{audience.copy}</p>
                <p className="mt-7 border-t border-white/20 pt-5 text-xs uppercase tracking-[0.13em] text-white/40">
                  {audience.meta}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function SpeakerProfile() {
  return (
    <section id="speaker" className="bg-[#0b0c0f] pb-24 text-white sm:pb-32">
      <div className="mx-auto grid max-w-[92rem] gap-12 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-20 lg:px-12">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.3rem] bg-white/5">
          <Image
            src="/speaking/tum-keynote-portrait.jpg"
            alt="Christian Nicolussi während einer Keynote"
            fill
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <SectionLabel>Christian Nicolussi</SectionLabel>
          <h2 className="mt-6 text-5xl font-semibold leading-[0.94] tracking-[-0.05em] sm:text-7xl">
            Erst Informatiker.
            <span className="block font-display font-medium italic text-blue-400">
              Dann Übersetzer.
            </span>
          </h2>
          <p className="text-white/55 mt-8 max-w-2xl text-lg leading-8">
            Christian leitet AI-Teams und entwickelt Enterprise-AI-Lösungen von
            der ersten Idee bis zum produktiven System. Sein technischer
            Hintergrund ist dabei Werkzeug, nicht Selbstzweck: Er kann tief in
            Architekturen, Modelle und Infrastruktur einsteigen – und genauso
            die Flughöhe wählen, die ein nicht-technisches Publikum braucht.
            Komplex, ohne kompliziert zu wirken; zugänglich, ohne oberflächlich
            zu werden.
          </p>
          <dl className="border-white/15 mt-10 grid grid-cols-3 border-y py-8">
            <div>
              <dt className="text-3xl font-semibold sm:text-5xl">100+</dt>
              <dd className="mt-2 text-xs leading-5 text-white/40">
                Vorträge & Workshops
              </dd>
            </div>
            <div className="border-white/15 border-l pl-5 sm:pl-8">
              <dt className="text-3xl font-semibold sm:text-5xl">10k+</dt>
              <dd className="mt-2 text-xs leading-5 text-white/40">
                Zuhörende
              </dd>
            </div>
            <div className="border-white/15 border-l pl-5 sm:pl-8">
              <dt className="text-3xl font-semibold sm:text-5xl">DE · EN</dt>
              <dd className="mt-2 text-xs leading-5 text-white/40">
                Bühnen & Räume
              </dd>
            </div>
          </dl>
          <Link
            href="https://www.christian-nicolussi.com/speaking"
            target="_blank"
            rel="noopener noreferrer"
            className="border-white/35 mt-8 inline-flex border-b pb-1 text-sm font-semibold text-white transition hover:border-blue-400 hover:text-blue-300"
          >
            Vollständiges Speaker-Profil
          </Link>
        </div>
      </div>
    </section>
  )
}

function OriginStory() {
  return (
    <section className="bg-[#0b0c0f] pb-24 text-white sm:pb-32">
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-[1.5rem] bg-[#15171d] p-7 sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-center lg:gap-20">
            <div>
              <p className="text-white/35 text-xs font-semibold uppercase tracking-[0.17em]">
                Wo alles begann · seit 2023
              </p>
              <h2 className="mt-6 break-normal text-4xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-[3.25rem]">
                100+ Abende in Volkshochschulen, Schulen und Bibliotheken.
                <span className="mt-2 block text-white/25">
                  Wer AI dort erklären kann, kann es überall.
                </span>
              </h2>
              <p className="text-white/55 mt-7 max-w-xl text-lg leading-8">
                AInleuchtend begann mit einer Überzeugung: Verständnis von AI
                darf nicht vom Jobtitel abhängen. Diese Haltung steckt heute in
                jeder Keynote.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="relative row-span-2 min-h-[28rem] overflow-hidden rounded-xl bg-white/5">
                <Image
                  src="/speaking/ai-for-seniors.jpg"
                  alt="AI-Einführung für Seniorinnen und Senioren"
                  fill
                  sizes="(min-width: 1024px) 28vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative min-h-[13.6rem] overflow-hidden rounded-xl bg-white/5">
                <Image
                  src="/speaking/ai-intuition-evening-lecture.jpg"
                  alt="Abendvortrag über AI-Intuition"
                  fill
                  sizes="(min-width: 1024px) 28vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative min-h-[13.6rem] overflow-hidden rounded-xl bg-white/5">
                <Image
                  src="/speaking/beck-akademie-panel-discussion.jpeg"
                  alt="Gespräch im Rahmen einer Weiterbildungsveranstaltung"
                  fill
                  sizes="(min-width: 1024px) 28vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-white/10 pt-10 sm:mt-16 sm:pt-12">
            <div className="grid gap-9 lg:grid-cols-[0.5fr_1fr] lg:items-stretch lg:gap-14">
              <div className="relative min-h-[27rem] overflow-hidden rounded-xl bg-[#c1c6c8] sm:min-h-[32rem] lg:min-h-0">
                <Image
                  src="/conny.jpeg"
                  alt="Cornelia Hayn, Dozentin für VHS-Kurse bei AInleuchtend"
                  fill
                  sizes="(min-width: 1024px) 28vw, 100vw"
                  className="object-cover object-top"
                />
                <span className="absolute inset-0 ring-1 ring-inset ring-white/10" />
              </div>

              <div className="flex flex-col justify-center lg:border-l lg:border-white/10 lg:pl-14">
                <p className="text-xs font-semibold uppercase tracking-[0.17em] text-blue-300">
                  Der Zugang bleibt · VHS-Kurse
                </p>
                <h3 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[3.4rem]">
                  KI-Wissen für alle wird weitergeführt.
                </h3>
                <p className="text-white/55 mt-6 max-w-3xl text-base leading-8 sm:text-lg">
                  Seit Herbst 2025 führt Cornelia Hayn die VHS-Kurse im Namen
                  von AInleuchtend weiter. Mit über zwei Jahrzehnten Erfahrung
                  als Dozentin sowie einem Hintergrund in Informatik und
                  Wirtschaftswissenschaften verbindet sie fachliche Tiefe mit
                  didaktischem Feingefühl – damit KI-Themen verständlich,
                  praxisnah und weiterhin für jeden zugänglich bleiben.
                </p>

                <div className="mt-9 border-y border-white/10 py-7">
                  <div>
                    <p className="text-2xl font-semibold text-white">
                      Cornelia Hayn
                    </p>
                    <p className="mt-1 text-base font-medium text-blue-300">
                      Dozentin · VHS-Kurse
                    </p>
                  </div>

                  <dl className="mt-7 grid gap-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
                    <div className="sm:pr-5">
                      <dt className="text-xl font-semibold text-white">
                        20+ Jahre
                      </dt>
                      <dd className="text-white/45 mt-1 text-sm leading-6">
                        Lehrerfahrung
                      </dd>
                    </div>
                    <div className="sm:px-5">
                      <dt className="text-xl font-semibold text-white">
                        Interdisziplinär
                      </dt>
                      <dd className="text-white/45 mt-1 text-sm leading-6">
                        Informatik &amp; Wirtschaft
                      </dd>
                    </div>
                    <div className="sm:pl-5">
                      <dt className="text-xl font-semibold text-white">
                        Praxisnah
                      </dt>
                      <dd className="text-white/45 mt-1 text-sm leading-6">
                        Didaktik &amp; Wissenstransfer
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="kontakt" className="bg-blue-700 py-24 text-white sm:py-28">
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.48fr] lg:items-end lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
              Gespräch anfragen
            </p>
            <h2 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.92] tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]">
              Welche Frage soll Ihr Publikum anders sehen?
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-blue-100 lg:justify-self-end">
            Schicken Sie Anlass, Publikum und Termin. Daraus entsteht ein
            Format, das zu Ihrem Event passt.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <a
            href={inquiryHref}
            className="hover:bg-white/15 rounded-[1rem] border border-white/20 bg-white/10 p-6 transition sm:p-8"
          >
            <span className="block text-xs font-semibold uppercase tracking-[0.17em] text-blue-200">
              E-Mail
            </span>
            <span className="mt-4 block break-all text-lg font-semibold sm:text-2xl">
              christianbernhard089@gmail.com
            </span>
          </a>
          <a
            href="tel:+491778028796"
            className="hover:bg-white/15 rounded-[1rem] border border-white/20 bg-white/10 p-6 transition sm:p-8"
          >
            <span className="block text-xs font-semibold uppercase tracking-[0.17em] text-blue-200">
              Telefon
            </span>
            <span className="mt-4 block text-2xl font-semibold">
              +49 177 8028796
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#090a0d] text-white">
      <div className="mx-auto max-w-[92rem] px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <Image
            src="/LogoWhite.svg"
            alt="AInleuchtend"
            width={180}
            height={35}
            className="h-auto w-[10rem]"
          />
          <div className="text-white/45 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link href="https://www.christian-nicolussi.com" target="_blank">
              Portfolio
            </Link>
            <Link
              href="https://www.linkedin.com/company/ainleuchtend"
              target="_blank"
            >
              LinkedIn
            </Link>
            <Link href="/imprint">Impressum</Link>
            <Link href="/dataprotection">Datenschutz</Link>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-7 text-xs text-white/30 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} AInleuchtend · Christian Nicolussi
          </p>
          <p>Keynotes und Executive Sessions über Artificial Intelligence</p>
        </div>
      </div>
    </footer>
  )
}

export function KeynoteLanding() {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <StageHighlights />
        <LogoMarquee />
        <FeaturedKeynote />
        <Topics />
        <Audiences />
        <SpeakerProfile />
        <OriginStory />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
