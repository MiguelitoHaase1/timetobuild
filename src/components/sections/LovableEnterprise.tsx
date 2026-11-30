import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { lovable } from '@/content'
import { useSectionTracking } from '@/hooks'

const statusStyles: Record<string, string> = {
  Approved: 'bg-[#E7F0E7] text-[#3F6B45]',
  Waiting: 'bg-[#FBEFD9] text-[#8A5A12]',
  New: 'bg-coral-light text-coral',
}

function SourceLink({ url, label }: { url: string; label: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-dotted underline-offset-2 transition-colors hover:text-coral"
    >
      {label}
    </a>
  )
}

/** A plain-words picture of the idea: someone types a request, a working app appears. */
function PromptToApp() {
  const { demo } = lovable

  return (
    <figure className="relative">
      <div className="rounded-panel border border-border-light bg-white p-5 shadow-[0_24px_60px_rgba(26,26,26,0.10)] md:p-6">
        <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-text-muted">
          {demo.promptLabel}
        </p>
        <div className="rounded-card bg-cream-panel px-4 py-3 text-[15px] leading-relaxed text-text-primary">
          {demo.prompt}
        </div>

        <div className="my-4 flex items-center gap-3 text-text-muted" aria-hidden="true">
          <span className="h-px flex-1 bg-border-light" />
          <img src={lovable.icon} alt="" className="h-5 w-5" />
          <span className="text-[12px] font-medium">Lovable builds it</span>
          <span className="h-px flex-1 bg-border-light" />
        </div>

        <div className="overflow-hidden rounded-card border border-border-light">
          <div className="flex items-center gap-1.5 border-b border-border-light bg-cream px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-border-medium" />
            <span className="h-2 w-2 rounded-full bg-border-medium" />
            <span className="h-2 w-2 rounded-full bg-border-medium" />
            <span className="ml-2 text-[12px] font-medium text-text-secondary">{demo.appTitle}</span>
          </div>
          <ul className="divide-y divide-border-light">
            {demo.rows.map((row) => (
              <li key={row.title} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-medium text-text-primary">{row.title}</p>
                  <p className="text-[12px] text-text-muted">{row.owner}</p>
                </div>
                <span
                  className={`flex-shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyles[row.status]}`}
                >
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-4 flex flex-wrap gap-2">
          {demo.chips.map((chip) => (
            <li
              key={chip}
              className="rounded-full border border-border-light px-3 py-1 text-[12px] font-medium text-text-secondary"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-center text-[12px] text-text-muted">{demo.caption}</figcaption>
    </figure>
  )
}

export function LovableEnterprise() {
  const sectionRef = useSectionTracking('lovable')

  return (
    <section ref={sectionRef} id="lovable" className="scroll-mt-16 bg-white px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Intro: the claim and the picture */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <a href={lovable.url} target="_blank" rel="noopener noreferrer" className="mb-8 inline-block">
              <img src={lovable.logo} alt="Lovable logo" className="h-8 w-auto md:h-9" />
            </a>
            <Eyebrow className="mb-4">{lovable.eyebrow}</Eyebrow>
            <SectionHeading level={2} className="section-heading mb-6">
              {lovable.heading}
            </SectionHeading>
            <div className="space-y-4 text-lg leading-relaxed text-text-secondary md:text-xl">
              {lovable.lead.map((paragraph) => (
                <p key={paragraph} className="text-inherit">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex items-baseline gap-3 border-l-2 border-coral pl-4">
              <span className="whitespace-nowrap font-serif text-4xl font-semibold text-text-primary">{lovable.stat.value}</span>
              <span className="text-[15px] leading-snug text-text-secondary">
                {lovable.stat.label}.{' '}
                <span className="text-text-muted">
                  Source: <SourceLink url={lovable.stat.sourceUrl} label={lovable.stat.sourceLabel} />
                </span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <PromptToApp />
          </Reveal>
        </div>

        {/* Three reasons it works in a large company */}
        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {lovable.pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.08}>
              <article className="h-full rounded-panel border border-border-light bg-cream p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-coral/60">
                <p className="mb-4 font-serif text-sm font-semibold text-coral">0{index + 1}</p>
                <h3 className="mb-3 text-[22px] font-semibold leading-tight text-text-primary">{pillar.title}</h3>
                <p className="text-[16px] leading-relaxed text-text-secondary">{pillar.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Governance: the questions security asks */}
        <Reveal className="mt-8">
          <div className="rounded-panel bg-text-primary px-6 py-10 text-white md:px-12 md:py-14">
            <div className="max-w-2xl">
              <h3 className="text-[28px] font-semibold leading-tight md:text-[34px]">{lovable.controlsHeading}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-white/70">{lovable.controlsIntro}</p>
            </div>

            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {lovable.controls.map((control) => (
                <div key={control.title} className="border-t border-white/15 pt-5">
                  <dt className="mb-2 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-coral">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-coral" />
                    {control.title}
                  </dt>
                  <dd className="text-[15px] leading-relaxed text-white/85">{control.description}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-10 text-[12px] leading-relaxed text-white/50">
              Sources:{' '}
              {lovable.sources.map((source, index) => (
                <span key={source.url}>
                  {index > 0 && ' · '}
                  <SourceLink url={source.url} label={source.label} />
                </span>
              ))}
              . {lovable.sourceNote}
            </p>
          </div>
        </Reveal>

        {/* Bridge to the approach */}
        <Reveal className="mt-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-panel border border-coral/30 bg-coral-light px-6 py-8 md:flex-row md:items-center md:px-12">
            <div className="max-w-2xl">
              <h3 className="text-[26px] font-semibold leading-tight text-text-primary">{lovable.bridge.heading}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-text-secondary">{lovable.bridge.body}</p>
            </div>
            <a href="#approach" className="btn-primary flex-shrink-0">
              {lovable.bridge.cta}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
