import { Fragment, useRef } from 'react'
import { tokenize } from '../lib/text'
import { useSplitReveal } from '../hooks/useSplitReveal'

/**
 * Heading with a masked line-by-line reveal.
 * `text` supports *emphasis* and \n line breaks (see src/lib/text.jsx).
 */
export default function SplitText({ as: Tag = 'h2', text, className = '', active = true, scroll = true, delay = 0, id }) {
  const ref = useRef(null)
  useSplitReveal(ref, { active, scroll, delay })
  const lines = tokenize(text)

  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((words, li) => (
        <Fragment key={li}>
          {words.map((t, wi) => (
            <Fragment key={wi}>
              <span className="word-mask">
                <span className="word-inner">{t.em ? <em>{t.w}</em> : t.w}</span>
              </span>
              {wi < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
          {li < lines.length - 1 ? <br /> : null}
        </Fragment>
      ))}
    </Tag>
  )
}
