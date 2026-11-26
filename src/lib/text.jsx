import { Fragment } from 'react'

/**
 * Tiny markup for copy in the data files:
 *   *word*   -> italic emphasis (Indigo on light sections, Gold on dark)
 *   \n       -> forced line break (headings only)
 */

/** Render a string with *emphasis* as React nodes (no splitting). */
export function rich(str) {
  return str.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <em key={i}>{part.slice(1, -1)}</em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

/** Split a string into lines of words, keeping track of *emphasis* spans. */
export function tokenize(str) {
  let em = false
  return str.split('\n').map((line) =>
    line
      .split(/\s+/)
      .filter(Boolean)
      .map((raw) => {
        const stars = (raw.match(/\*/g) || []).length
        const wordEm = em || raw.startsWith('*')
        if (stars % 2 === 1) em = !em
        return { w: raw.replace(/\*/g, ''), em: wordEm }
      }),
  )
}

/** Plain text version (for aria labels, meta). */
export const plain = (str) => str.replace(/\*/g, '').replace(/\n/g, ' ')

/** Letters of a single-line string, keeping *emphasis* (spaces become non-breaking). */
export function letters(str) {
  const out = []
  tokenize(str)[0].forEach((word, wi) => {
    if (wi > 0) out.push({ ch: ' ', em: false })
    ;[...word.w].forEach((ch) => out.push({ ch, em: word.em }))
  })
  return out
}
