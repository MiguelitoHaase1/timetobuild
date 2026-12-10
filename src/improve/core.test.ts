import { describe as suite, expect, it } from 'vitest'
import { ancestors, buildRequest, isDecorative, pickTarget, checkToken, cssPath, decodeJwt, describe, isImproveHash, isImprovePath, isSelectable, sameText } from './core'

const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_')
const jwt = (claims: object) => `${b64({ alg: 'RS256' })}.${b64(claims)}.sig`
const NOW = 1_800_000_000_000

suite('isImproveHash', () => {
  it('matches #improve in any case and nothing else', () => {
    expect(isImproveHash('#improve')).toBe(true)
    expect(isImproveHash('#IMPROVE')).toBe(true)
    expect(isImproveHash('#improvement')).toBe(false)
    expect(isImproveHash('')).toBe(false)
  })
})

suite('isImprovePath', () => {
  it('matches /improve with or without a trailing slash, nothing else', () => {
    expect(isImprovePath('/improve')).toBe(true)
    expect(isImprovePath('/improve/')).toBe(true)
    expect(isImprovePath('/Improve')).toBe(true)
    expect(isImprovePath('/improvements')).toBe(false)
    expect(isImprovePath('/')).toBe(false)
  })
})

suite('checkToken', () => {
  const exp = NOW / 1000 + 3600
  it('accepts a fresh token for the right client', () => {
    expect(checkToken(jwt({ aud: 'cid', exp, email: 'a@b.c' }), NOW, 'cid')).toBe('ok')
  })
  it('rejects a token minted for another client', () => {
    expect(checkToken(jwt({ aud: 'other', exp }), NOW, 'cid')).toBe('invalid')
  })
  it('treats a token with under five minutes left as expired', () => {
    expect(checkToken(jwt({ aud: 'cid', exp: NOW / 1000 + 120 }), NOW, 'cid')).toBe('expired')
  })
  it('rejects garbage and null', () => {
    expect(checkToken('nope', NOW, 'cid')).toBe('invalid')
    expect(checkToken(null, NOW, 'cid')).toBe('invalid')
  })
  it('decodes non-ASCII names', () => {
    const t = `x.${btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({ name: 'Søren' }))))}.y`
    expect(decodeJwt(t)?.name).toBe('Søren')
  })
})

suite('describe', () => {
  it('reports tag, text, nearest source stamp and section', () => {
    document.body.innerHTML = `<section id="hero" data-src="src/components/sections/Hero.tsx:10">
      <div><h1 data-src="src/components/sections/Hero.tsx:12">Build   it\nnow</h1></div></section>`
    const h1 = document.querySelector('h1')!
    const t = describe(h1)
    expect(t.tag).toBe('h1')
    expect(t.text).toBe('Build it now')
    expect(t.src).toBe('src/components/sections/Hero.tsx:12')
    expect(t.section).toBe('hero')
    expect(t.path).toBe('section#hero > div > h1')
    expect(t.html).not.toContain('data-src')
  })
  it('numbers siblings of the same tag in the path', () => {
    document.body.innerHTML = '<ul><li>a</li><li>b</li></ul>'
    expect(cssPath(document.querySelectorAll('li')[1])).toBe('ul > li:nth-of-type(2)')
  })
})

suite('isSelectable', () => {
  it('skips the page shell and the overlay', () => {
    document.body.innerHTML = '<div id="root"><p>x</p></div><div data-improve-ui><button>b</button></div>'
    expect(isSelectable(document.querySelector('p'))).toBe(true)
    expect(isSelectable(document.getElementById('root'))).toBe(false)
    expect(isSelectable(document.body)).toBe(false)
    expect(isSelectable(document.querySelector('button'))).toBe(false)
  })
})

suite('buildRequest', () => {
  const target = { tag: 'p', text: 'x', src: null, section: null, path: 'p', html: '<p>x</p>' }
  it('strips the hash from the page URL', () => {
    const r = buildRequest([{ kind: 'prompt', target, prompt: 'shorter' }], 'tok', 'https://timetobuild.ai/#improve', { w: 390, h: 844 }, 'ua')
    expect(r.page_url).toBe('https://timetobuild.ai/')
    expect(r.client.viewport).toBe('390x844')
    expect(r.app).toBe('timetobuild')
  })
  it('refuses an empty batch', () => {
    expect(() => buildRequest([], 'tok', 'u', { w: 1, h: 1 }, 'ua')).toThrow()
  })
  it('treats whitespace-only differences as the same text', () => {
    expect(sameText('a  b\n', 'a b')).toBe(true)
    expect(sameText('a b', 'a c')).toBe(false)
  })
})

suite('pickTarget', () => {
  it('skips an empty background glow and takes the copy beneath it', () => {
    document.body.innerHTML = `<div id="root"><section id="why">
      <div aria-hidden="true" class="glow"></div>
      <p>Building the factory is a solved problem.</p></section></div>`
    const glow = document.querySelector('.glow')!
    const p = document.querySelector('p')!
    expect(isDecorative(glow)).toBe(true)
    expect(pickTarget([glow, p, document.querySelector('section')!])).toBe(p)
  })
  it('keeps pictures and icons tappable even without text', () => {
    document.body.innerHTML = '<div id="root"><figure><svg aria-hidden="true"></svg></figure></div>'
    expect(isDecorative(document.querySelector('figure')!)).toBe(false)
    expect(isDecorative(document.querySelector('svg')!)).toBe(false)
  })
  it('lets taps on the overlay through', () => {
    document.body.innerHTML = '<div data-improve-ui><button>Send</button></div><p>x</p>'
    expect(pickTarget([document.querySelector('button')!, document.querySelector('p')!])).toBeNull()
  })
  it('walking up from a glow reaches its section', () => {
    document.body.innerHTML = '<div id="root"><section id="why"><h2>Why now</h2><div class="glow"></div></section></div>'
    expect(pickTarget(ancestors(document.querySelector('.glow')))?.id).toBe('why')
  })
})

suite('pickTarget with a tap point', () => {
  const box = (el: Element, left: number, top: number, w: number, h: number) =>
    (el.getBoundingClientRect = () => ({ left, top, right: left + w, bottom: top + h, width: w, height: h, x: left, y: top, toJSON: () => ({}) }))
  it('skips a stretched card button and takes the body text under the finger', () => {
    document.body.innerHTML = `<div id="root"><article>
      <h3><button>Continuous discovery</button></h3>
      <p>Weekly interviews with real users.</p></article></div>`
    const button = document.querySelector('button')!
    const p = document.querySelector('p')!
    box(button, 0, 0, 300, 30) // the title line; its ::after covers the card
    box(p, 0, 40, 300, 60)
    // elementsFromPoint lists the button first: its ::after is on top.
    expect(pickTarget([button, p], { x: 50, y: 60 })).toBe(p)
    expect(pickTarget([button, p], { x: 50, y: 10 })).toBe(button)
  })
})
