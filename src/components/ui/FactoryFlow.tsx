import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { problem } from '@/content'
import { usePrefersReducedMotion } from '@/hooks'

const { fed, factory, costs } = problem.flow

/** When a part plays, counted from the moment its group scrolls into view. */
const at = (seconds: number) => ({ '--flow-at': `${seconds}s` }) as React.CSSProperties

const labelClass = 'font-sans text-[15px] font-semibold leading-none md:text-base'

/**
 * The problem in one picture: what the factory is fed, the factory, and the bill that comes out.
 * It is the factory from "Why now": navy, under the same saw-tooth roof, with the first of three doors in rust.
 *
 * The picture is complete as it stands. When it scrolls into view it tells the story once: each request
 * is pushed into the factory, the doors work through them, and the costs are stamped onto the bill.
 * All motion lives in index.css behind `prefers-reduced-motion: no-preference` and only adds to the still picture.
 * Three columns from tablets up; on a phone it stacks and reads top to bottom.
 */
export function FactoryFlow({ className = '' }: { className?: string }) {
  const flowRef = useRef<HTMLDivElement>(null)
  const billRef = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const flowInView = useInView(flowRef, { once: true, amount: 0.35 })
  // On a phone the bill is a screen further down, so it waits for its own turn.
  const billInView = useInView(billRef, { once: true, amount: 0.6 })
  const play = (inView: boolean) => (!reducedMotion && inView ? 'in' : 'still')

  return (
    <div
      ref={flowRef}
      data-testid="factory-flow"
      data-play={play(flowInView)}
      className={`mx-auto grid max-w-[26rem] text-left md:max-w-4xl md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,1.45fr)] ${className}`.trim()}
    >
      {/* What goes in. From tablets up each request points at the factory wall. */}
      <div data-testid="flow-fed" className="flex flex-col justify-center md:pr-3 md:pt-6">
        <h3 className={`${labelClass} mb-3.5 text-text-primary`}>{fed.title}</h3>
        <ul className="flex flex-col gap-2 md:gap-2.5">
          {fed.items.map((item, index) => (
            <li key={item} className="relative flex">
              {/* A copy of the request that slides into the factory. Only there while the story plays. */}
              <span aria-hidden="true" style={at(0.5 + index * 0.28)} className="flow-ghost flow-chip absolute inset-0 hidden bg-coral/30 opacity-0 md:block" />
              <span
                style={at(0.5 + index * 0.28)}
                className="flow-push flow-chip relative flex min-h-[48px] flex-1 items-center rounded-button bg-cream-panel px-4 py-2.5 text-[15px] leading-snug text-text-primary md:min-h-[54px] md:rounded-none md:pr-7 md:text-base"
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Phones only: the way down into the factory. */}
      <div aria-hidden="true" className="flex justify-center py-2.5 md:hidden">
        <svg viewBox="0 0 24 28" className="flow-drop h-7 w-6 text-text-muted" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v22M5 17l7 7 7-7" />
        </svg>
      </div>

      {/* The factory. It sits above the requests, so they slide in behind its wall. */}
      <div data-testid="flow-factory" className="relative z-10 flex flex-col">
        <svg aria-hidden="true" viewBox="0 0 300 44" preserveAspectRatio="none" className="block h-9 w-full md:h-11">
          <path className="fill-charcoal" d="M0 44V2l100 42V2l100 42V2l100 42z" />
          {/* The glass in each tooth of the roof. */}
          <path d="M9 40V20M109 40V20M209 40V20" stroke="#fff" strokeOpacity={0.28} strokeWidth={2} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="flex flex-1 flex-col items-center justify-between gap-6 overflow-hidden bg-charcoal pt-6 text-center text-white md:rounded-bl-card md:pt-7">
          <div className="px-4">
            <h3 className="font-heading text-[21px] font-semibold leading-tight text-white md:text-[20px] lg:text-[22px]">{factory.title}</h3>
            <p className="mt-1.5 text-[15px] leading-snug text-white/80 md:text-base">{factory.line}</p>
          </div>
          {/*
            The factory floor: three doors, the first in rust as in the small mark in "Why now", and a belt
            that carries what they build out towards the bill. The boxes move one door along, twice, while the story plays.
          */}
          <svg aria-hidden="true" viewBox="0 0 240 100" className="block h-auto w-full max-w-[340px]" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
            <rect x="31" y="4" width="46" height="44" rx="3.5" stroke="none" className="fill-coral" />
            <rect x="97.8" y="4.8" width="44.4" height="42.4" rx="3" strokeOpacity={0.5} strokeWidth={1.6} />
            <rect x="163.8" y="4.8" width="44.4" height="42.4" rx="3" strokeOpacity={0.5} strokeWidth={1.6} />
            {/* Each door lights up in turn while the factory builds. */}
            {[97, 163].map((x, index) => (
              <rect key={x} x={x} y={4} width={46} height={44} rx={3.5} stroke="none" style={at(1.45 + index * 0.2)} className="flow-door fill-coral opacity-0" />
            ))}
            {/* What gets built, on its way out. One box waits off each end, so the belt is never empty. */}
            <g style={at(1.5)} className="flow-belt">
              {[-22, 44, 110, 176].map((x) => (
                <rect key={x} x={x} y={55} width={20} height={20} rx={2.5} className="fill-charcoal" strokeWidth={1.8} />
              ))}
            </g>
            {/* The belt, its rollers and its legs. */}
            <rect x="-10" y="76" width="260" height="11" rx="5.5" className="fill-charcoal" strokeOpacity={0.75} strokeWidth={1.8} />
            {[10, 32, 54, 76, 98, 120, 142, 164, 186, 208, 230].map((x) => (
              <circle key={x} cx={x} cy={81.5} r={2} fill="#fff" fillOpacity={0.55} stroke="none" />
            ))}
            <path d="M54 88v12M186 88v12" strokeOpacity={0.45} strokeWidth={1.8} />
          </svg>
        </div>
      </div>

      {/* What comes out: the bill, torn off at its far edge. */}
      <div ref={billRef} data-testid="flow-costs" data-play={play(billInView)} className="flow-bill relative z-10 bg-coral-tint px-5 pb-7 pt-6 md:mt-11 md:flex md:flex-col md:justify-center md:py-5 md:pl-7 md:pr-10">
        <h3 className={`${labelClass} text-ember-deep`}>{costs.title}</h3>
        <ul className="mt-2">
          {costs.items.map((item, index) => (
            <li
              key={item}
              style={at(index * 0.34)}
              className="flow-stamp -mx-2 border-t border-dashed border-coral/40 px-2 py-3 font-heading text-[19px] font-semibold leading-[1.25] text-text-primary [text-wrap:balance] first:border-t-0 lg:text-[21px]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
