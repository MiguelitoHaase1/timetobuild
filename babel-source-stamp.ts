// Stamps every host JSX element (div, p, h1 …) with data-src="src/file.tsx:line".
// The #improve overlay reads it, so a tap on the phone tells Claude which file
// and line rendered that element. Components (<Hero />) are skipped: React does
// not pass unknown props through them, and the host element inside gets its
// own stamp anyway. Same idea as lovable-tagger, written small.
import path from 'node:path'
import type { PluginObj, types as BabelTypes } from '@babel/core'

export const SOURCE_ATTR = 'data-src'

export default function sourceStamp({ types: t }: { types: typeof BabelTypes }): PluginObj {
  return {
    name: 'source-stamp',
    visitor: {
      JSXOpeningElement(p, state) {
        const name = p.node.name
        if (name.type !== 'JSXIdentifier' || !/^[a-z]/.test(name.name)) return
        const already = p.node.attributes.some(
          (a) => a.type === 'JSXAttribute' && a.name.name === SOURCE_ATTR,
        )
        const line = p.node.loc?.start.line
        const file = state.file.opts.filename
        if (already || !line || !file || file.includes('node_modules')) return
        const rel = path.relative(state.file.opts.root ?? process.cwd(), file)
        p.node.attributes.push(
          t.jsxAttribute(t.jsxIdentifier(SOURCE_ATTR), t.stringLiteral(`${rel}:${line}`)),
        )
      },
    },
  }
}
