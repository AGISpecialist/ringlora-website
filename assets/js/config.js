/*
 * Ringlora site configuration.
 *
 * TODO (Mohammad): before launch, replace contactEmail with a real inbox
 * you check (for example hello@yourdomain.com once the domain and email
 * are set up). The demo-request form uses it for the "Send by email"
 * fallback.
 *
 * Optional: if you later add a form service (for example a Cloudflare
 * Pages Function, Formspree, or similar), put its POST endpoint in
 * formEndpoint and the form will submit there as JSON instead.
 */
window.RINGLORA_CONFIG = {
  contactEmail: "hello@ringlora.com", // TODO: replace with a real, monitored inbox
  formEndpoint: "" // TODO: optional form POST endpoint; leave empty to use email/copy fallback
};
