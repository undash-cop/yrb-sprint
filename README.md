# YRB Service Centre website

Static website for YRB Service Centre in Hoskote, Bangalore.

Live host used by the current site: https://yrb-services.undash-cop.com/

## Run locally

```bash
python3 -m http.server 8080
```

Open http://localhost:8080/.

The pages are Home, About, Services, Contact, and 404. There is no build step.

## Enquiry form

The contact page form is the public enquiry form.

Until an external platform is connected, submissions are captured with **Netlify Forms**. The form name is `enquiry`. After this site is deployed on Netlify, submissions appear in the Netlify Forms dashboard for that site. Netlify Forms does not receive posts from a local static server.

### Connect an external platform later

Edit `js/enquiry-config.js`:

1. Set `endpoint` to the platform HTTPS URL.
2. Leave `endpoint` as `null` to keep using Netlify Forms.
3. The browser sends JSON: `name`, `organisation`, `phone`, `email`, `service`, `message`, `page`. `organisation` may be empty for an individual enquiry.
4. A 2xx response shows the success message. Any other result shows the failure message and keeps the form usable.

Do not put secret API keys in `enquiry-config.js`. Browser code is public. If the platform needs a secret, terminate that on the platform or on a server the owner controls.

The form shows a success state after an accepted submission and a failure state if validation fails or the request does not succeed. Phone and email stay available if the form cannot send.

## Publish

Netlify publishes the repository root. This project does not need a Node build. `NODE_VERSION` is kept for the existing Netlify setting.

Old leftover URLs (`/blog-home`, `/feedback`, `/elements`, `/RepairDoc`, `/mail.php`) redirect to the home page or the contact page.

## Images and libraries

The logo and favicon are the supplied YRB marks. The logo file still reads “YRB Services”.

The laptop on the bench is drawn in the page with Three.js. Three.js is stored in `vendor/` under its MIT licence. Unbounded, Outfit, and IBM Plex Mono are stored in `fonts/` under the SIL Open Font License.

If WebGL is missing, or the visitor prefers reduced motion, the page shows a static bench and the same services and contact details.
