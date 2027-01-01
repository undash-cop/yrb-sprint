# YRB Service Centre website

Next.js App Router website for YRB Service Centre in Hoskote, Bangalore.

Live host: https://yrb-services.undash-cop.com/

## Project structure

```
app/                 Pages, layout, sitemap, robots, and AI-readable routes
components/          Shared React UI
lib/                 Site data, services, enquiry config, and Three.js scan
public/              Fonts, images, Netlify form skeleton, and verification file
```

Shared business details live in `lib/site.ts`. The seven services live in `lib/services.ts`. Brand pages live in `lib/brands.ts`. Problem guides live in `lib/guides.ts`. FAQ answers live in `lib/faq.ts`.

## Run locally

This project needs Node 22 or later.

```bash
npm install
npm run dev
```

Open http://localhost:8080/. The pages are `/`, `/about`, `/services`, `/guides`, `/brands`, `/faq`, `/organisations`, `/hoskote`, `/hours`, `/before-you-visit`, `/computer-repair`, `/laptop-repair`, `/desktop-repair`, `/seasonal-offer`, `/contact`, one page per service, such as `/services/display-repair`, one page per brand, and one page per problem guide.

Build the production site with:

```bash
npm run build
npm start
```

## AI-readable production output

The HTML pages are server-rendered, so crawlers receive the business facts without running the 3D scene.

The production site also publishes:

- `/llms.txt` — overview and links for language models
- `/llms-full.txt` — all public pages as one markdown file
- `/index.md`, `/about.md`, `/services.md`, `/guides.md`, `/brands.md`, `/faq.md`, `/organisations.md`, `/hoskote.md`, `/hours.md`, `/before-you-visit.md`, `/computer-repair.md`, `/laptop-repair.md`, `/desktop-repair.md`, `/seasonal-offer.md`, `/contact.md` — markdown versions of each page
- `/services/<service>.md` — markdown for each service page, for example `/services/display-repair.md`
- `/brands/<brand>.md` and `/guides/<guide>.md` — markdown for brand and problem-guide pages
- `/site.json` — structured business details, services, and brands
- JSON-LD `LocalBusiness` data on every page
- `/robots.txt` and `/sitemap.xml`

Each HTML page includes `rel="alternate"` markdown links and `rel="describedby"` pointing at `/llms.txt`.

## Enquiry form

The enquiry form is shared by every page. Call and WhatsApp links use `+91 9739586645`. A review prompt on the main pages points customers to the Google listing for YRB Services in Hoskote.

Until an external platform is connected, submissions are captured with **Netlify Forms**. The form name is `enquiry`. Next.js submits to the static skeleton at `/__forms.html`, which Netlify detects at deploy time. After this site is deployed on Netlify, submissions appear in the Netlify Forms dashboard for that site. Netlify Forms does not receive posts from the local Next.js server.

### Connect an external platform later

Edit `lib/enquiry-config.ts`:

1. Set `endpoint` to the platform HTTPS URL.
2. Leave `endpoint` as `null` to keep using Netlify Forms.
3. The browser sends JSON: `name`, `organisation`, `phone`, `email`, `service`, `message`, `page`. `organisation` may be empty for an individual enquiry.
4. A 2xx response shows the success message. Any other result shows the failure message and keeps the form usable.

Do not put secret API keys in `enquiry-config.ts`. Browser code is public. If the platform needs a secret, terminate that on the platform or on a server the owner controls.

The form shows a success state after an accepted submission and a failure state if validation fails or the request does not succeed. Phone and email stay available if the form cannot send.

## Publish

Netlify installs dependencies, runs `npm run build`, and uses the Next.js runtime. `NODE_VERSION` is `22`.

Old page URLs (`/about.html`, `/services.html`, `/contact.html`, and trailing-slash paths) redirect to the clean paths. Leftover URLs (`/blog-home`, `/feedback`, `/elements`, `/RepairDoc`, `/mail.php`) redirect to the home page or the contact page.

## Images and libraries

The logo and favicon are the supplied YRB marks. The logo file still reads “YRB Services”.

The laptop on the bench is drawn in the page with Three.js. Unbounded, Outfit, and IBM Plex Mono are stored in `public/fonts/` under the SIL Open Font License.

If WebGL is missing, or the visitor prefers reduced motion, the page shows a static bench and the same services and contact details.
