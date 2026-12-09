# Seoul & Beyond — The Local Edit

A static English-language Korean travel & K-culture magazine, built for GitHub Pages, Cloudflare Pages, Netlify or any static host. No build step, no framework, no backend.

**Live structure**

```
korea-local-guide/
├── index.html                     Homepage (hero, category bento, filterable field notes, essentials, newsletter)
├── about.html                     About + editorial policy
├── contact.html                   Contact form (composes an email) + work-with-us
├── privacy-policy.html            GDPR/CCPA + Google AdSense cookie disclosure
├── terms.html                     Terms of use
├── 404.html                       Not-found page
├── articles/
│   ├── first-time-seoul-kpop-kdrama-itinerary.html
│   ├── korea-transport-tmoney-ktx-apps-2026.html
│   ├── seoul-street-food-local-markets-guide.html
│   ├── olive-young-must-buys-and-tax-refund.html
│   └── seoul-neighborhoods-where-to-stay.html
├── assets/
│   ├── style.css                  Full design system (≈1,000 lines)
│   ├── main.js                    Search, category filter, menu, reveal, TOC, share, forms, Seoul clock
│   └── favicon.svg
├── images/                        Six AI-generated photographs, WebP (96–173 KB each) + source JPGs
├── sitemap.xml
├── robots.txt
├── ads.txt                        Placeholder — see “Before you publish”
└── preview-desktop.png / preview-mobile.png   Local render screenshots
```

## Run locally

```bash
cd sites/korea-local-guide
python3 -m http.server 8000
# open http://localhost:8000
```

There is no build step. Editing HTML/CSS/JS is enough.

## Before you publish (important)

1. **Domain.** Every canonical, Open Graph, sitemap and email address currently uses `seoullocaledit.com` / `hello@seoullocaledit.com` as a placeholder. Replace all of them with the real domain (a project page on GitHub Pages needs its full `https://username.github.io/repo/` URL).
2. **AdSense.** Paste the AdSense loader into the `<head>` of each page (a commented example is in `index.html`). Replace each `<span class="ad-slot__space">` with the real `<ins class="adsbygoogle">` unit. Add your publisher line to `ads.txt` in the form `google.com, pub-XXXXXXXX, DIRECT, f08c47fec0942fa0`.
3. **Newsletter.** The form is front-end only: it validates the address and shows a confirmation, but does not store or send anything. Connect Buttondown, Mailchimp, MailerLite or Formspree before launch, or remove the form.
4. **Contact form.** It opens the visitor's mail app with the message pre-filled (`mailto:`). Change the address in `assets/main.js` and the HTML.
5. **Photos.** All six images were generated for this build. They are editorial-quality but not real photographs of specific places; if the site claims “photographed in Bukchon”, either shoot real photos or adjust the captions. Check licensing/usage terms of the image tool before commercial publication.
6. **Author identity.** Bylines read “Seoul & Beyond Editors” rather than an invented person. Add the real author/editor name if you want a named byline.
7. **Facts.** Fares, hours and refund rules were checked against official sources in December 2026 (Seoul Metro, Seoul City, Korail, Korea Tourism Organization, Korea Customs). They change; re-verify before each season.
8. **Social preview.** Add a 1200×630 `og-image.jpg` and point the `og:image` tags at it for better link previews (currently the hero WebP is used).

## Design notes

- **Palette:** hanji ivory `#FAF8F5`, ink `#171614`, dancheong red `#BD4A31`, celadon `#1D4C5B`, gold `#A9864F`.
- **Type:** Fraunces (display serif) + Plus Jakarta Sans (text), Google Fonts with `display=swap`.
- **Layout:** 12-column bento category grid, 3-column field notes, sticky article rail with TOC, editorial drop caps, pull quotes and data tables.
- **Performance:** system-font fallback, WebP images under 175 KB, lazy loading below the fold, no JS libraries, inline SVG icons, CSS-only animations.
- **Accessibility:** skip link, focus-visible outlines, aria labels on icon buttons, `prefers-reduced-motion` support, semantic landmarks, alt text on every image.
- **SEO:** unique titles/descriptions, canonical URLs, Open Graph/Twitter cards, Article + BreadcrumbList + WebSite/Organization JSON-LD, sitemap, robots, `ads.txt`.

## Tested

Local render at 1280×800 and 390×844, all internal links, category tabs, search overlay, mobile menu, article reading progress and TOC highlighting. See `preview-desktop.png` and `preview-mobile.png`.
