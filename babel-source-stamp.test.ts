import { transformSync } from '@babel/core'
import { expect, it } from 'vitest'
import sourceStamp from './babel-source-stamp'

const run = (code: string, filename = '/repo/src/components/Hero.tsx') =>
  transformSync(code, {
    filename,
    root: '/repo',
    configFile: false,
    babelrc: false,
    parserOpts: { plugins: ['jsx', 'typescript'] },
    plugins: [sourceStamp],
  })!.code!

it('stamps host elements with repo-relative file:line', () => {
  const out = run('const A = () => (\n  <section>\n    <h1>Hi</h1>\n  </section>\n)')
  expect(out).toContain('<section data-src="src/components/Hero.tsx:2">')
  expect(out).toContain('<h1 data-src="src/components/Hero.tsx:3">')
})

it('leaves components, existing stamps and node_modules alone', () => {
  expect(run('const A = () => <Hero />')).not.toContain('data-src')
  expect(run('const A = () => <p data-src="keep">x</p>')).toContain('data-src="keep"')
  expect(run('const A = () => <p />', '/repo/node_modules/x/y.tsx')).not.toContain('data-src')
})
