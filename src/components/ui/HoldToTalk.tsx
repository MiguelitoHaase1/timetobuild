import { useEffect, useRef, useState } from 'react'

interface Recognition {
  continuous: boolean
  interimResults: boolean
  lang: string
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}
type SpeechWindow = Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }

const recogniser = () => (window as SpeechWindow).SpeechRecognition ?? (window as SpeechWindow).webkitSpeechRecognition

const PROBLEMS: Record<string, string> = {
  'not-allowed': 'The microphone is blocked. Allow it in your browser, or type instead.',
  'service-not-allowed': 'Your browser blocks voice input. You can still type.',
  'audio-capture': 'No microphone found. You can still type.',
  'no-speech': 'I heard nothing. Hold the button while you talk, or type instead.',
  network: 'Voice input could not connect. You can still type.',
}

interface HoldToTalkProps {
  value: string
  onChange: (value: string) => void
  /** True from the moment the button goes down until the last words are in. */
  onActiveChange: (active: boolean) => void
  maxLength: number
}

/**
 * Hold the button and talk: the browser turns it into text after what is already typed.
 * Same as on Michael's booking page. Shows nothing in a browser that can't do it.
 */
export function HoldToTalk({ value, onChange, onActiveChange, maxLength }: HoldToTalkProps) {
  const recognition = useRef<Recognition | null>(null)
  const [phase, setPhase] = useState<'idle' | 'listening' | 'finishing'>('idle')
  const [problem, setProblem] = useState('')

  // Closing the pop-up mid-sentence switches the microphone off.
  useEffect(
    () => () => {
      const current = recognition.current
      if (!current) return
      current.onresult = current.onerror = current.onend = null
      current.abort()
    },
    []
  )

  const Recogniser = recogniser()
  if (!Recogniser) return null

  const end = () => {
    recognition.current = null
    setPhase('idle')
    onActiveChange(false)
  }

  const start = () => {
    if (recognition.current) return // Still listening, or finishing the last words.
    const current = new Recogniser()
    const typed = value.trimEnd()
    current.continuous = true
    current.interimResults = true
    current.lang = navigator.language || 'en-GB'
    current.onresult = (event) => {
      const spoken = Array.from(event.results, (result) => result[0]?.transcript ?? '').join(' ').trim()
      onChange([typed, spoken].filter(Boolean).join(' ').slice(0, maxLength))
    }
    current.onerror = ({ error }) => {
      if (error !== 'aborted') setProblem(PROBLEMS[error] ?? 'Voice input stopped. You can still type.')
      current.onend = null
      current.abort()
      end()
    }
    current.onend = end
    recognition.current = current
    setProblem('')
    setPhase('listening')
    onActiveChange(true)
    try {
      current.start()
    } catch {
      setProblem('Voice input could not start. You can still type.')
      end()
    }
  }

  const stop = () => {
    if (phase !== 'listening') return
    setPhase('finishing')
    recognition.current?.stop()
  }

  const isTalkKey = (key: string) => key === ' ' || key === 'Enter'

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <button
        type="button"
        aria-label="Hold to talk"
        aria-pressed={phase === 'listening'}
        // Not `disabled`: that would drop the keyboard focus out of the pop-up.
        aria-disabled={phase === 'finishing'}
        onPointerDown={(event) => {
          if (event.button !== 0) return
          event.preventDefault()
          event.currentTarget.setPointerCapture(event.pointerId)
          start()
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
        onKeyDown={(event) => {
          if (!isTalkKey(event.key)) return
          event.preventDefault()
          if (!event.repeat) start()
        }}
        onKeyUp={(event) => {
          if (!isTalkKey(event.key)) return
          event.preventDefault()
          stop()
        }}
        onBlur={stop}
        onContextMenu={(event) => event.preventDefault()}
        className={`inline-flex min-h-[40px] touch-none select-none items-center gap-2 rounded-full border px-4 text-[16px] font-medium transition-colors duration-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
          phase === 'listening' ? 'border-coral bg-coral text-white' : 'border-border-medium bg-white text-text-primary hover:border-coral'
        }`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="2" width="6" height="12" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v4" />
        </svg>
        {phase === 'listening' ? 'Listening…' : phase === 'finishing' ? 'Finishing…' : 'Hold to talk'}
      </button>
      <p role="status" className="text-[16px] leading-snug text-text-secondary empty:hidden">
        {problem}
      </p>
    </div>
  )
}
