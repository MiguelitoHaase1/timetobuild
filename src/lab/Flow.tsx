import { BLUE, YELLOW } from '@/components/ui/drawingColours'
import { problem } from '@/content'

const { fed, factory, costs } = problem.flow

const lower = (title: string) => title.charAt(0).toLowerCase() + title.slice(1)

const Way = () => <span aria-hidden="true" className="font-mono text-[15px] leading-none"><span className="min-[900px]:hidden">↓</span><span className="hidden min-[900px]:inline">→</span></span>

/** The problem in one picture: what the factory is fed, the factory, and what it costs. Three columns, or a stack on a phone. */
export function Flow() {
  return (
    <figure className="ln-figure" data-testid="factory-flow">
      <div className="ln-figure__frame ln-figure__frame--tall">
        <div className="ln-columns grid-cols-[1fr_0.9fr_1.15fr]">
          <div data-testid="flow-fed">
            <div className="flex justify-between"><h3 className="ln-label ln-label--ink">{fed.title}</h3><Way /></div>
            <ul className="ln-list mt-3">{fed.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>

          <div data-testid="flow-factory" className="flex flex-col">
            <div className="flex justify-between"><h3 className="ln-label ln-label--ink">{factory.title}</h3><Way /></div>
            <div className="mt-3 flex flex-1 flex-col justify-between gap-4 [border-top:var(--ln-rule-soft)] pt-2.5">
              <p>{factory.line}</p>
              <svg aria-hidden="true" viewBox="0 0 200 96" className="block w-full max-w-[260px]" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 94h196" />
                <path d="M12 94V30l34 24V30l34 24V30l34 24v40z" fill={BLUE} />
                <path d="M26 94V74h16v20M56 94V74h16v20M86 94V74h16v20" />
                {[124, 148, 172].map((x) => <path key={x} fill={YELLOW} d={`M${x} 76h18v18h-18zM${x + 6} 76v6h6v-6`} />)}
                {[136, 160].map((x) => <path key={x} fill={YELLOW} d={`M${x} 57h18v18h-18zM${x + 6} 57v6h6v-6`} />)}
              </svg>
            </div>
          </div>

          <div data-testid="flow-costs">
            <h3 className="ln-label">{costs.title}</h3>
            <ul className="ln-list mt-3">{costs.items.map((item) => <li key={item} className="font-medium">{item}</li>)}</ul>
          </div>
        </div>
      </div>
      <figcaption><span>From {lower(fed.title)} to {lower(costs.title)}</span></figcaption>
    </figure>
  )
}
