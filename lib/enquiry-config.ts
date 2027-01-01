/**
 * Enquiry submission hook.
 *
 * Leave endpoint as null to send the form to Netlify Forms.
 * To connect an external platform later, set endpoint to that platform's HTTPS URL.
 *
 * When endpoint is set, the browser POSTs JSON:
 *   { name, organisation, phone, email, service, message, page }
 * organisation may be empty for an individual enquiry.
 * A 2xx response is treated as success. Any other result is treated as failure.
 *
 * Do not put secret keys in this file. Browser code is public.
 */
export const enquiryConfig = {
  endpoint: null as string | null,
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json"
  },
  netlifyFormName: "enquiry",
  netlifyAction: "/__forms.html"
};
