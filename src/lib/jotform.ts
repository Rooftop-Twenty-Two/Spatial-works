import { JOTFORM_SUBMIT_BASE } from '@/config/site'

/**
 * Posts a form to Jotform's EU submit endpoint: the same request Jotform's
 * own source-code embed makes, sent with `fetch` so the page never leaves.
 * Going through the submit endpoint (not the API) is what makes Jotform's
 * email notifications fire. No API key is involved, so this is safe in the
 * browser.
 *
 * Resolves true only when Jotform answers 2xx. A network failure or any
 * other status resolves false, so the caller never shows a false success.
 */
export async function submitToJotform(
  formId: string,
  entries: [name: string, value: string][],
): Promise<boolean> {
  const body = new FormData()
  body.set('formID', formId)
  body.set('simple_spc', `${formId}-${formId}`)
  body.set('website', '') // Jotform's own spam trap; must be posted empty
  for (const [name, value] of entries) body.append(name, value)
  try {
    const response = await fetch(`${JOTFORM_SUBMIT_BASE}/${formId}`, { method: 'POST', body })
    return response.ok
  } catch {
    return false
  }
}
