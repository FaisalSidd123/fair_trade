/**
 * ============================================================================
 *  QUOTE REQUEST API: this is where the form gets connected to a backend.
 * ============================================================================
 *
 * TODO: Replace the simulated request below with a real call. Options:
 *   - your own endpoint:   fetch('/api/quote', { method: 'POST', body: formData })
 *   - a form service:      Formspree, Basin, Netlify Forms, etc.
 *   - an email relay:      a serverless function that emails the sales team
 *
 * `formData` is a FormData instance containing:
 *   name, company, email, country, category, quantity, message, techPack (File, optional)
 *
 * Throw an Error to show the form's error state; resolve to show success.
 */
export async function submitQuoteRequest(formData) {
  // --- Example real implementation -----------------------------------------
  // const res = await fetch('https://your-api.example.com/quote', {
  //   method: 'POST',
  //   body: formData,
  // })
  // if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  // return res.json()
  // ---------------------------------------------------------------------------

  // Simulated network delay (frontend only for now)
  void formData
  await new Promise((resolve) => setTimeout(resolve, 1400))
  return { ok: true }
}
