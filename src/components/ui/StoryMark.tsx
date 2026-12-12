export type StoryMarkName = 'factory' | 'bill' | 'loop' | 'gain'

/** A tiny drawing of what is behind a section's button. Line work in the text colour, one part in rust. */
export function StoryMark({ name }: { name: StoryMarkName }) {
  return (
    <svg
      data-testid={`${name}-mark`}
      aria-hidden="true"
      viewBox="0 0 48 32"
      className="h-[27px] w-10 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === 'factory' && (
        <>
          <path d="M2 30V12l14 7V12l14 7V12l14 7v11z" />
          <rect x="6" y="21" width="7" height="9" rx="1" stroke="none" className="fill-coral" />
          <path d="M20 30v-8h6v8M34 30v-8h6v8" />
        </>
      )}
      {name === 'bill' && (
        <>
          <path d="M12 3h24v24l-4 3-4-3-4 3-4-3-4 3-4-3z" />
          <path d="M17 10h14M17 15h14" />
          <path d="M17 21h8" strokeWidth={2.6} className="stroke-coral" />
        </>
      )}
      {name === 'loop' && (
        <>
          <path d="M33 8a13 13 0 1 0 4 9" />
          <path d="M34 2v7h-7" />
          <circle cx="24" cy="17" r="4.5" stroke="none" className="fill-coral" />
        </>
      )}
      {name === 'gain' && (
        <>
          <path d="M12 4l9 3v8c0 7-4 11-9 14-5-3-9-7-9-14V7z" />
          <path d="M28 22h4v8h-4zM35 16h4v14h-4zM42 8h4v22h-4z" stroke="none" className="fill-coral" />
        </>
      )}
    </svg>
  )
}
