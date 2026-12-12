import { site } from '@/content'

/** The letters of the name, each with its distance from the left. */
const LETTERS: ReadonlyArray<readonly [x: number, path: string]> = [
  [182, 'M0 0H36V9H23V49H13V9H0Z'],
  [228, 'M3 0H33V9H23V40H33V49H3V40H13V9H3Z'],
  [276, 'M0 49V0H10L18 21L26 0H36V49H27V20L20 34H16L9 20V49Z'],
  [321, 'M2 0H34V9H12V20H32V29H12V40H34V49H2Z'],
  [410, 'M0 0H36V9H23V49H13V9H0Z'],
  [457, 'M18 -.5Q35 -.5 35 15V34Q35 49.5 18 49.5Q1 49.5 1 34V15Q1 -.5 18 -.5ZM18 8.5Q11 8.5 11 15V34Q11 40.5 18 40.5Q25 40.5 25 34V15Q25 8.5 18 8.5Z'],
  [544, 'M2 0H19Q34 0 34 13Q34 21 28 24Q36 27 36 36Q36 49 21 49H2ZM12 9V20H19Q24 20 24 14.5Q24 9 19 9ZM12 28V40H20Q26 40 26 34Q26 28 20 28Z'],
  [590, 'M1 0H11V33Q11 40.5 18 40.5Q25 40.5 25 33V0H35V33Q35 49.5 18 49.5Q1 49.5 1 33Z'],
  [636, 'M3 0H33V9H23V40H33V49H3V40H13V9H3Z'],
  [680, 'M4 0H14V40H35V49H4Z'],
  [734, 'M1 0H17Q36 0 36 18V31Q36 49 17 49H1ZM11 9V40H17Q26 40 26 31V18Q26 9 17 9Z'],
]

/** Michael's own logo, 12 Dec 2026, in his own colours: design/logo/Time-To-Build.svg. The letters are outlines, so no font is needed. */
export function Logo() {
  return (
    <svg role="img" aria-label={site.name} viewBox="0 0 770 98" fill="#161F36" fillRule="evenodd">
      <path d="M0 0h42v42H0zM48 0h42v42H48zM48 48h42v50H48z" />
      <path fill="#BB452F" d="M96 0h42v42H96z" />
      {LETTERS.map(([x, path]) => <path key={x} transform={`translate(${x} 35)`} d={path} />)}
    </svg>
  )
}
