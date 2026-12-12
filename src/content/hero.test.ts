import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { VIDEO_HOST, heroVideo, problemVideo, approachVideo, outcomesVideo, film } from './hero'

// Every Vercel deploy keeps its own copy of public/. Videos there cost ~100 MB a deploy and filled
// the free plan's 10 GB on 11 Dec 2026, so video files must come from Supabase Storage.
describe('site videos', () => {
  const sources = [heroVideo?.src, problemVideo.src, approachVideo.src, outcomesVideo.src, film.src].filter(Boolean) as string[]

  it('load from Supabase Storage, not from the deploy', () => {
    for (const src of sources) expect(src.startsWith(`${VIDEO_HOST}/`)).toBe(true)
  })

  it('are not shipped in public/', () => {
    for (const src of sources) {
      const name = src.split('/').pop()
      expect(existsSync(`public/videos/${name}`)).toBe(false)
    }
  })
})
