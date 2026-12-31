# YRB Service Centre website

Static website for YRB Service Centre in Hoskote, Bangalore.

Live host used by the current site: https://yrb-services.undash-cop.com/

## Run locally

```bash
python3 -m http.server 8080
```

Open http://localhost:8080/.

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

The form shows a success state after a accepted submission and a failure state if validation fails or the request does not succeed. Phone and email stay available if the form cannot send.

## Publish

Netlify publishes the repository root. This project does not need a Node build. `NODE_VERSION` is kept for the existing Netlify setting.

## Images

The logo and favicon are the supplied YRB marks. The logo file still reads “YRB Services”.

The previous stock photos (`banner-img.png`, `o1.jpg`, `o2.jpg`, `o3.jpg`, `o4.jpg`) were template images, not photographs of this service centre. The pages now show one placeholder illustration, `images/hero-bench.svg`, on the home page. The other designed illustrations remain in `images/` and are not shown, so the layout stays quieter:

- `images/audience-individual.svg`
- `images/audience-organisation.svg`
- `images/service-chip.svg`
- `images/service-maintain.svg`
- `images/service-keyboard.svg`
- `images/service-display.svg`

These illustrations are placeholders. Replace the hero illustration with a photograph of the Hoskote service centre when the owner supplies one. Do not present the illustrations as photos of the premises or staff.
