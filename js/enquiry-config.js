/**
 * Enquiry submission hook.
 *
 * Leave endpoint as null to send the form to Netlify Forms (temporary capture).
 * To connect an external platform later, set endpoint to that platform's HTTPS URL.
 * The browser will POST JSON:
 *   { name, phone, email, service, message, page }
 * A 2xx response is treated as success. Any other result is treated as failure.
 *
 * Optional: set headers if the platform needs a public token. Do not put secret
 * keys in this file; they would be visible to every visitor.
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
