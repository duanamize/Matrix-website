# Matrix Techno Consulting — Website

A static, multi-page website. It has no build step, no framework and no server-side code, so it can be uploaded to any static host as is.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home: hero, services overview, expertise, process preview, featured projects, leadership |
| `about.html` | Company story, mission and vision, values, founder profile, career timeline, certifications |
| `services.html` | Six service lines (with deep-link anchors) and the Stage 1 deliverables tables |
| `process.html` | Engagement steps, the four lifecycle stages with sign-off gates, engagement terms |
| `projects.html` | 17 programmes with category filters |
| `contact.html` | Contact details, enquiry form, map link, FAQ |
| `privacy.html` | Privacy policy |
| `404.html` | Page-not-found page |

Shared files: `css/style.css`, `js/main.js`, `assets/` (logo, founder photo, favicon).

## Deploy

Upload the **contents of this `website` folder** and nothing else. Keep the source PDFs out of the upload.

- **Netlify:** drag the `website` folder onto app.netlify.com/drop, or connect a repository. `netlify.toml` sets security and cache headers.
- **Vercel:** run `vercel` inside this folder, or import the repository. `vercel.json` sets the headers.
- **cPanel / Apache hosting:** upload everything, including `.htaccess`, to `public_html`. `.htaccess` sets the 404 page, compression, caching and security headers.
- **Any other static host** (GitHub Pages, S3, Cloudflare Pages): upload the files and set `404.html` as the error page.

## Before go-live checklist

1. **Domain:** replace `https://www.example.com` in `sitemap.xml` and `robots.txt` with the live domain.
2. **Email:** the site uses `harshlal9@outlook.com` (from the founder's profile). To switch to a business address, search all `.html` files and `js/main.js` for that address and replace it.
3. **Contact form:** by default, Send opens the visitor's email app with the enquiry pre-filled. This works with no backend. To receive submissions directly instead:
   - create a free form at formspree.io;
   - add `data-endpoint="https://formspree.io/f/YOUR_ID"` to the `<form id="contactForm">` tag in `contact.html`.
   The form then posts in the background and shows a success message. The security headers already allow `formspree.io`.
4. **Content sign-off:** the projects page lists work the founder delivered in earlier roles (Reliance, HPE, Yotta, Cemindia/Adani), with a disclaimer saying so. Ask the client to confirm they are comfortable naming those organisations.
5. **Google Search Console:** after launch, submit `sitemap.xml`.

## Editing content

Each page is plain HTML. The header and footer are repeated in every page, so a change to the navigation or footer needs to be made in all 8 `.html` files.

## Notes

- Fonts are loaded from Google Fonts. If they are blocked, the site falls back to system fonts.
- Animations respect the visitor's "reduce motion" setting, and the content stays visible if JavaScript is disabled.
- Tested in headless Chrome at desktop (1440px) and mobile (390px) widths: no script errors, no horizontal overflow, all links and anchors resolve.
