import type { ReactNode } from 'react'
import type { FactoryIcon } from '@/content'

/** One drawing per station, on a 40 by 40 grid. Used by the simple factory and the detailed one. */
export const factoryIcons: Record<FactoryIcon, ReactNode> = {
  intake: (
    <>
      <path d="M5 22l5-14h20l5 14v10H5z" />
      <path d="M5 22h9l2 5h8l2-5h9" />
    </>
  ),
  spec: (
    <>
      <path d="M9 4h16l7 7v25H9z" />
      <path d="M25 4v7h7" />
      <path d="M14 23l5 5 8-10" />
    </>
  ),
  build: (
    <>
      <rect x="4" y="5" width="13" height="11" />
      <rect x="23" y="5" width="13" height="11" />
      <rect x="4" y="24" width="13" height="11" />
      <rect x="23" y="24" width="13" height="11" />
      <path d="M10.5 16v8M29.5 16v8" />
    </>
  ),
  verify: (
    <>
      <path d="M20 4l14 5v10c0 9-6 14-14 17C12 33 6 28 6 19V9z" />
      <path d="M13 20l5 5 9-10" />
    </>
  ),
  ship: (
    <>
      <path d="M5 13l15-8 15 8v15l-15 8-15-8z" />
      <path d="M5 13l15 8 15-8M20 21v15" />
    </>
  ),
  operate: <path d="M3 21h8l4-11 7 22 5-15 2 4h8" />,
}
