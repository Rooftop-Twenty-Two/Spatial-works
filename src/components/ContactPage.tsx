import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

import { ArrowButton } from '@/components/ui/button-with-icon'
import { Container, SiteShell } from '@/components/Sections'
import { CONTACT_FORM } from '@/config/site'
import { CONTACT_META } from '@/config/seo'
import { usePageMeta } from '@/lib/page-meta'
import { submitToJotform } from '@/lib/jotform'

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const PROJECT_TYPES = [
  'Signage',
  'Feature walls',
  'Branded interiors',
  'Architectural finishes',
  'Biophilic / green walls',
  'Something else',
]

const DETAILS: { label: string; value: string; href?: string }[] = [
  { label: 'Email', value: 'jonathan@spatialworks.ie', href: 'mailto:jonathan@spatialworks.ie' },
  { label: 'Phone', value: '+353 86 173 4251', href: 'tel:+353861734251' },
  { label: 'Studio', value: 'Dublin, Ireland' },
]

/* ------------------------------------------------------------------ */
/*  Form fields                                                        */
/* ------------------------------------------------------------------ */

const inputCls =
  'w-full rounded-xl border border-sw-black/15 bg-sw-white px-4 py-3 text-base text-sw-black transition-colors placeholder:text-steel focus:border-sw-black focus:outline-none focus:ring-2 focus:ring-sw-orange/25'

function FieldLabel({ children, required }: { children: ReactNode; required?: boolean }) {
  return (
    <span className="mb-2 block text-base font-medium text-sw-black">
      {children}
      {required && <span className="text-sw-orange"> *</span>}
    </span>
  )
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null
  return (
    <span id={id} role="alert" className="mt-2 block text-sm text-sw-orange">
      {children}
    </span>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
  placeholder,
  error,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  placeholder?: string
  error?: string
}) {
  return (
    <label className="block">
      <FieldLabel required={required}>{label}</FieldLabel>
      <input
        className={inputCls}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      <FieldError id={`${name}-error`}>{error}</FieldError>
    </label>
  )
}

/* Spam trap, as on the BCI forms: off-screen, hidden from assistive tech and
   out of the tab order, so only a bot fills it in. */
const HONEYPOT_NAME = 'company_website'

function HoneypotField() {
  return (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
    >
      <label>
        Company website
        <input type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}

type Status = 'idle' | 'sending' | 'sent' | 'failed'
type Errors = { name?: string; email?: string; message?: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <FieldLabel>{label}</FieldLabel>
      <select className={`${inputCls} appearance-none`} name={name} defaultValue="">
        <option value="" disabled>
          Select an option
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  )
}

/* ------------------------------------------------------------------ */
/*  Contact page                                                       */
/* ------------------------------------------------------------------ */

export function ContactPage() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const sent = status === 'sent'

  usePageMeta(CONTACT_META)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return

    const form = e.currentTarget
    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? '').trim()

    // A filled trap means a bot: show the success message, send nothing.
    if (value(HONEYPOT_NAME)) {
      setStatus('sent')
      return
    }

    const name = value('name')
    const email = value('email')
    const company = value('company')
    const projectType = value('projectType')
    const message = value('message')

    const found: Errors = {}
    if (!name) found.name = 'Please enter your name.'
    if (!email) found.email = 'Please enter your email address.'
    else if (!EMAIL_RE.test(email)) found.email = 'Please enter a valid email address.'
    if (!message) found.message = 'Please tell us a little about the project.'
    setErrors(found)
    const firstInvalid = (['name', 'email', 'message'] as const).find((k) => found[k])
    if (firstInvalid) {
      setStatus('idle')
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setStatus('sending')
    const entries: [string, string][] = [
      [CONTACT_FORM.fields.name, name],
      [CONTACT_FORM.fields.email, email],
      [CONTACT_FORM.fields.message, message],
    ]
    // Optional answers are only sent when given. Project type goes as the
    // option label exactly as shown, which is what Jotform's dropdown expects.
    if (company) entries.push([CONTACT_FORM.fields.company, company])
    if (projectType) entries.push([CONTACT_FORM.fields.projectType, projectType])
    const ok = await submitToJotform(CONTACT_FORM.id, entries)
    setStatus(ok ? 'sent' : 'failed')
  }

  return (
    <SiteShell>
      <main>
        {/* Intro */}
        <section className="bg-sw-white pt-12 md:pt-20">
          <Container>
            <span className="eyebrow text-sw-orange">Contact</span>
            <h1 className="track-display mt-5 max-w-[15ch] text-4xl font-bold leading-[0.98] md:text-6xl">
              Let&apos;s build something exceptional
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">
              Tell us about the space, the brief and the deadline. We design,
              supply and install — and we&apos;ll tell you straight what works.
            </p>
          </Container>
        </section>

        {/* Form + details */}
        <section className="bg-sw-white py-14 md:py-20">
          <Container className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-16">
            {/* Form */}
            <div className="md:col-span-7">
              {sent ? (
                <div className="rounded-2xl border border-sw-black/10 p-8 md:p-10">
                  <h2 className="track-display text-2xl font-semibold md:text-3xl">
                    Thanks — message received
                  </h2>
                  <p className="mt-3 text-lg leading-relaxed text-graphite">
                    We&apos;ll be in touch within one working day. For anything
                    urgent, email{' '}
                    <a className="text-sw-orange underline underline-offset-4" href="mailto:jonathan@spatialworks.ie">
                      jonathan@spatialworks.ie
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="eyebrow mt-8 text-graphite underline underline-offset-4 transition-colors hover:text-sw-black"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Field label="Name" name="name" required placeholder="Your name" error={errors.name} />
                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      error={errors.email}
                    />
                    <Field label="Company" name="company" placeholder="Company / brand" />
                    <SelectField label="Project type" name="projectType" options={PROJECT_TYPES} />
                  </div>
                  <label className="block">
                    <FieldLabel required>Tell us about the project</FieldLabel>
                    <textarea
                      className={`${inputCls} min-h-[9rem] resize-y`}
                      name="message"
                      required
                      placeholder="Location, scope, rough timeline and budget if you have one…"
                      aria-invalid={errors.message ? true : undefined}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                    />
                    <FieldError id="message-error">{errors.message}</FieldError>
                  </label>
                  <HoneypotField />
                  {status === 'failed' && (
                    <p role="alert" className="rounded-xl border border-sw-orange/40 px-4 py-3 text-base text-sw-black">
                      Sorry, your message didn&apos;t send. Please try again, or contact us directly at{' '}
                      <a className="text-sw-orange underline underline-offset-4" href="mailto:jonathan@spatialworks.ie">
                        jonathan@spatialworks.ie
                      </a>{' '}
                      or{' '}
                      <a className="text-sw-orange underline underline-offset-4" href="tel:+353861734251">
                        +353 86 173 4251
                      </a>
                      .
                    </p>
                  )}
                  <ArrowButton type="submit" tone="dark" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                  </ArrowButton>
                  <p className="text-sm text-graphite">
                    We only use the details you send here to reply to your enquiry.
                  </p>
                </form>
              )}
            </div>

            {/* Details + image */}
            <aside className="md:col-span-4 md:col-start-9">
              <dl className="space-y-7 border-t border-sw-black/10 pt-8">
                {DETAILS.map((d) => (
                  <div key={d.label}>
                    <dt className="eyebrow text-graphite">{d.label}</dt>
                    <dd className="mt-2 text-lg text-sw-black">
                      {d.href ? (
                        <a className="transition-colors hover:text-sw-orange" href={d.href}>
                          {d.value}
                        </a>
                      ) : (
                        d.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-sw-black/5">
                <img
                  src="/brand/project-corporate.jpg"
                  alt="A Spatial Works installation"
                  className="h-full w-full object-cover"
                />
              </div>
            </aside>
          </Container>
        </section>
      </main>
    </SiteShell>
  )
}
