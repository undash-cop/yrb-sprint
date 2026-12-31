/**
 * Enquiry submission hook.
 *
 * Leave endpoint as null to send the form to Netlify Forms for temporary capture.
 * To connect an external platform later, set endpoint to that platform's HTTPS URL.
 *
 * When endpoint is set, the browser POSTs JSON:
 *   { name, organisation, phone, email, service, message, page }
 * organisation may be empty for an individual enquiry.
 * A 2xx response is treated as success. Any other result is treated as failure.
 *
 * Optional: set headers if the platform needs a public token.
 * Do not put secret keys in this file. Browser code is public.
 */
window.YRB_ENQUIRY = {
  endpoint: null,
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json"
  },
  netlifyFormName: "enquiry"
};
