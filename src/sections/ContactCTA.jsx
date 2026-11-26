import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_CURVE } from '../lib/gsap'
import { submitQuoteRequest } from '../lib/api'
import Button from '../components/Button'
import SectionLabel from '../components/SectionLabel'
import SplitText from '../components/SplitText'
import { contact, contactDetails } from '../data/content'
import { products } from '../data/products'

const MAX_FILE = 15 * 1024 * 1024
const FILE_TYPES = ['pdf', 'ai', 'zip', 'xlsx', 'xls', 'jpg', 'jpeg', 'png']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const E = contact.errors
const F = contact.fields

const EMPTY = { name: '', company: '', email: '', country: '', category: '', quantity: '', message: '' }
const ORDER = ['name', 'company', 'email', 'country', 'category', 'quantity', 'message', 'techPack']

function validate(v, file) {
  const e = {}
  if (!v.name.trim()) e.name = E.name
  if (!v.email.trim()) e.email = E.email
  else if (!EMAIL_RE.test(v.email.trim())) e.email = E.emailInvalid
  if (!v.country.trim()) e.country = E.country
  if (!v.category) e.category = E.category
  if (v.message.trim().length < 10) e.message = E.message
  if (file) {
    const ext = file.name.split('.').pop().toLowerCase()
    if (!FILE_TYPES.includes(ext)) e.techPack = E.fileType
    else if (file.size > MAX_FILE) e.techPack = E.fileSize
  }
  return e
}

const inputBase =
  'mt-2 w-full border-0 border-b border-loom-ink/30 bg-transparent px-0 py-3 text-[1.05rem] text-loom-ink placeholder:text-muted/70 transition-[border-color,box-shadow] duration-500 ease-loom focus:border-indigo focus:shadow-[0_1px_0_0_var(--indigo)] focus:outline-none'
const inputError = 'border-madder shadow-[0_1px_0_0_var(--madder)]'

function Field({ n, id, label, required, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline gap-3 label-mono text-muted">
        <span className="text-madder">{n}</span>
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="text-madder">*</span>
            <span className="sr-only">(required)</span>
          </>
        )}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto', transition: { duration: 0.4, ease: EASE_CURVE } }}
            exit={{ opacity: 0, height: 0, transition: { duration: 0.25 } }}
            className="overflow-hidden pt-2 text-[0.9rem] text-madder"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function SuccessMark() {
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" fill="none" aria-hidden="true">
      <motion.circle
        cx="44"
        cy="44"
        r="40"
        stroke="var(--thread-gold)"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1, transition: { duration: 1.2, ease: EASE_CURVE } }}
      />
      <motion.path
        d="M28 45l11 11 21-23"
        stroke="var(--madder)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1, transition: { duration: 0.8, delay: 0.6, ease: EASE_CURVE } }}
      />
    </svg>
  )
}

export default function ContactCTA() {
  const formRef = useRef(null)
  const [values, setValues] = useState(EMPTY)
  const [file, setFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [sheetNo] = useState(() => String(Math.floor(1000 + Math.random() * 9000)))
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })

  // Clicking a product card pre-selects its category
  useEffect(() => {
    const onSelect = (e) => {
      setValues((v) => ({ ...v, category: e.detail }))
      setErrors((er) => ({ ...er, category: undefined }))
    }
    window.addEventListener('ft:select-category', onSelect)
    return () => window.removeEventListener('ft:select-category', onSelect)
  }, [])

  const revalidate = (nextValues, nextFile, fields) => {
    const all = validate(nextValues, nextFile)
    setErrors((prev) => {
      const out = { ...prev }
      fields.forEach((f) => (out[f] = all[f]))
      return out
    })
  }

  const onChange = (e) => {
    const { name, value } = e.target
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name]) revalidate(next, file, [name])
  }
  const onBlur = (e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    revalidate(values, file, [name])
  }
  const onFile = (e) => {
    const f = e.target.files?.[0] ?? null
    setFile(f)
    setTouched((t) => ({ ...t, techPack: true }))
    revalidate(values, f, ['techPack'])
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(values, file)
    setErrors(errs)
    setTouched(Object.fromEntries(ORDER.map((k) => [k, true])))
    const first = ORDER.find((k) => errs[k])
    if (first) {
      formRef.current.querySelector(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')
    try {
      const fd = new FormData()
      Object.entries(values).forEach(([k, v]) => fd.append(k, v.trim()))
      if (file) fd.append('techPack', file)
      await submitQuoteRequest(fd) // <- see src/lib/api.js
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(EMPTY)
    setFile(null)
    setErrors({})
    setTouched({})
    setStatus('idle')
  }

  const fieldProps = (name) => ({
    id: `f-${name}`,
    name,
    value: values[name],
    onChange,
    onBlur,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `f-${name}-error` : undefined,
    className: `${inputBase} ${errors[name] ? inputError : ''}`,
  })

  return (
    <section id="contact" className="bg-greige py-28 lg:py-40" aria-labelledby="contact-title">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Left: heading + direct contact */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index="11" title={contact.label} />
            <SplitText id="contact-title" text={contact.heading} className="type-display mt-8" />
            <p className="mt-6 max-w-md text-muted">{contact.body}</p>

            {/* TODO: real contact details live in src/data/content.js -> contactDetails */}
            <dl className="mt-12 grid gap-6 border-t border-loom-ink/15 pt-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <dt className="label-mono text-muted">Office</dt>
                <dd className="mt-2">
                  <address className="not-italic">
                    {contactDetails.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </dd>
              </div>
              <div className="space-y-4">
                <div>
                  <dt className="label-mono text-muted">Phone</dt>
                  <dd className="mt-2">
                    <a className="thread-link" href={contactDetails.phoneHref}>
                      {contactDetails.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="label-mono text-muted">Email</dt>
                  <dd className="mt-2">
                    <a className="thread-link" href={`mailto:${contactDetails.email}`}>
                      {contactDetails.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
                <dt className="label-mono text-muted">Hours</dt>
                <dd className="mt-2">{contactDetails.hours}</dd>
              </div>
            </dl>

            <Button href={contactDetails.whatsappHref} variant="ghost" target="_blank" rel="noreferrer" className="mt-10">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.6-.3z" />
              </svg>
              {contactDetails.whatsappLabel}
            </Button>
          </div>
        </div>

        {/* Right: order sheet form */}
        <div className="lg:col-span-7">
          <div className="relative bg-raw-cotton p-6 sm:p-10 lg:p-14">
            <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-dashed border-loom-ink/20" />

            <div className="relative flex flex-wrap items-baseline justify-between gap-3 border-b border-loom-ink/80 pb-5">
              <p className="font-display text-[1.75rem] leading-none">{contact.sheetTitle}</p>
              <p className="label-mono text-muted">
                {contact.sheetRef} — No. {sheetNo} · {today}
              </p>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_CURVE } }}
                  exit={{ opacity: 0 }}
                  className="relative flex min-h-[520px] flex-col items-start justify-center gap-6 py-12"
                  role="status"
                >
                  <SuccessMark />
                  <h3 className="text-[clamp(2rem,3.4vw,3rem)] leading-[1.05]">{contact.success.title}</h3>
                  <p className="max-w-md text-muted">{contact.success.body}</p>
                  <Button variant="link" onClick={reset}>
                    {contact.success.again}
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: 0.5 } }}
                  exit={{ opacity: 0, y: -12, transition: { duration: 0.35 } }}
                  className="relative mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2"
                  aria-describedby="form-required-note"
                >
                  <p id="form-required-note" className="sm:col-span-2 label-mono text-[11px] text-muted">
                    Fields marked <span className="text-madder">*</span> are required
                  </p>

                  <Field n="01" id="f-name" label={F.name.label} required error={errors.name}>
                    <input type="text" autoComplete="name" placeholder={F.name.placeholder} {...fieldProps('name')} />
                  </Field>
                  <Field n="02" id="f-company" label={F.company.label} error={errors.company}>
                    <input type="text" autoComplete="organization" placeholder={F.company.placeholder} {...fieldProps('company')} />
                  </Field>
                  <Field n="03" id="f-email" label={F.email.label} required error={errors.email}>
                    <input type="email" autoComplete="email" inputMode="email" placeholder={F.email.placeholder} {...fieldProps('email')} />
                  </Field>
                  <Field n="04" id="f-country" label={F.country.label} required error={errors.country}>
                    <input type="text" autoComplete="country-name" placeholder={F.country.placeholder} {...fieldProps('country')} />
                  </Field>
                  <Field n="05" id="f-category" label={F.category.label} required error={errors.category}>
                    <select {...fieldProps('category')} className={`${fieldProps('category').className} select-chevron appearance-none pr-8 ${values.category ? '' : 'text-muted'}`}>
                      <option value="" disabled>
                        {F.category.placeholder}
                      </option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id} className="text-loom-ink">
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field n="06" id="f-quantity" label={F.quantity.label} error={errors.quantity}>
                    <input type="text" inputMode="text" placeholder={F.quantity.placeholder} {...fieldProps('quantity')} />
                  </Field>
                  <Field n="07" id="f-message" label={F.message.label} required error={errors.message} className="sm:col-span-2">
                    <textarea rows={4} placeholder={F.message.placeholder} {...fieldProps('message')} className={`${fieldProps('message').className} resize-y`} />
                  </Field>

                  <Field n="08" id="f-techPack" label={F.file.label} error={errors.techPack} className="sm:col-span-2">
                    <div className="mt-3 flex flex-wrap items-center gap-4">
                      <input
                        id="f-techPack"
                        name="techPack"
                        type="file"
                        accept=".pdf,.ai,.zip,.xlsx,.xls,.jpg,.jpeg,.png"
                        onChange={onFile}
                        aria-invalid={errors.techPack ? true : undefined}
                        aria-describedby={`f-techPack-hint${errors.techPack ? ' f-techPack-error' : ''}`}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        onClick={() => document.getElementById('f-techPack').click()}
                        className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-dashed border-loom-ink/50 px-5 py-2.5 text-sm font-semibold transition-colors duration-500 hover:border-loom-ink hover:bg-loom-ink hover:text-raw-cotton peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-madder"
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
                          <path d="M7 1v12M1 7h12" />
                        </svg>
                        {F.file.button}
                      </span>
                      <span className="text-sm text-muted">{file ? file.name : null}</span>
                    </div>
                    <p id="f-techPack-hint" className="mt-2 text-[0.85rem] text-muted">
                      {F.file.hint}
                    </p>
                  </Field>

                  <div className="flex flex-wrap items-center gap-6 border-t border-loom-ink/15 pt-8 sm:col-span-2">
                    <Button type="submit" disabled={status === 'sending'} className="disabled:opacity-70">
                      {status === 'sending' ? (
                        <>
                          <span aria-hidden="true" className="h-3.5 w-3.5 animate-spin rounded-full border border-current border-t-transparent" />
                          {contact.sending}
                        </>
                      ) : (
                        contact.submit
                      )}
                    </Button>
                    <AnimatePresence>
                      {status === 'error' && (
                        <motion.p
                          role="alert"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="max-w-sm text-[0.9rem] text-madder"
                        >
                          {E.submit}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
