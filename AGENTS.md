# Travel Website — Agent Instructions

## Project overview

This project is a small, premium-feeling travel website for a private Arabic-speaking guide and driver operating throughout Azerbaijan. The primary audience is visitors from Arab countries. The approved brand name is **سافر إلى أذربيجان**, meaning “Travel to Azerbaijan” / “Azərbaycana səyahət et”. The site is a static frontend only: there is no backend, database, authentication, online reservation system, payment flow, or admin panel.

The main conversion goal is to make a visitor contact the service provider through WhatsApp. Phone, Instagram, and Snapchat are secondary contact/social channels. Contact details will be supplied later and must remain configurable placeholders until then.

## Product decisions

- Framework: Astro with TypeScript.
- Rendering: static site generation suitable for GitHub Pages.
- Styling: a maintainable utility-first or component-scoped CSS approach; Tailwind CSS is preferred if it improves consistency and speed of implementation.
- Languages: English, Arabic, and Azerbaijani.
- Arabic must support RTL correctly, including document direction, alignment, navigation, spacing, icons, and mixed Latin/Arabic content.
- Responsive strategy: mobile-first, with polished tablet and desktop layouts.
- No pricing is shown.
- No customer review/testimonial section in the initial version.
- No map in the initial version.
- No separate About page; the guide/service introduction belongs on the home page.
- No separate service pages unless the content later becomes substantial enough to justify them.
- No online booking form. Use clear WhatsApp call-to-action buttons instead.
- Vehicle categories only: Sedan, SUV, Minivan, and Minibus. Do not invent vehicle brands, models, prices, passenger capacities, or technical specifications.
- Service coverage: all of Azerbaijan.
- The guide may be described as experienced and Arabic-speaking. Do not add unsupported personal claims, certifications, years of experience, or customer numbers.
- The provider's personal name is not displayed.

## Proposed information architecture

Keep the first release intentionally small:

- `/en/` — English home page.
- `/ar/` — Arabic home page with RTL layout.
- Optional root route — a lightweight language chooser or redirect, depending on the final GitHub Pages deployment path.

The home page should contain:

1. A strong hero section with a concise value proposition and primary WhatsApp CTA.
2. A short introduction to the local, Arabic-speaking guide and driver.
3. Services: tours, local guidance, airport/other transfers if confirmed by content, and private transport.
4. Vehicle categories: Sedan, SUV, Minivan, and Minibus.
5. Azerbaijan destinations or travel experiences, using only destinations that are approved or clearly presented as examples.
6. A compact contact section with WhatsApp, phone, Instagram, and Snapchat placeholders.
7. A simple footer with language switcher, social links, and basic SEO/legal links if required later.

Do not add filler sections merely to make the page longer. Every section must help a visitor understand the service or contact the provider.

## Brand and messaging

The approved brand is:

- Arabic: `سافر إلى أذربيجان`
- Transliteration: `Safir ila Azerbaijan`
- Azerbaijani meaning: `Azərbaycana səyahət et`
- English meaning: `Travel to Azerbaijan`

Use the Arabic brand as the primary visual identity because Arab-country visitors are the main audience. The transliteration may be used in metadata, technical identifiers, accessible fallback text, or a future domain if needed. Preserve the Arabic spelling exactly, including the preposition `إلى`.

Before launch, check domain availability, social-handle availability, and trademark/confusion risk. Do not shorten the Arabic name into grammatically incorrect wording such as `سافر أذربيجان` in customer-facing copy.

The hero copy should be written for Arab-country visitors and should communicate private travel support in Azerbaijan. A suitable working direction is:

- English: “Travel to Azerbaijan with a trusted local guide.”
- Arabic: `سافر إلى أذربيجان مع مرشد محلي موثوق.`

The Arabic brand name and hero copy must be reviewed for natural Modern Standard Arabic before launch. Do not use a word-for-word machine-style translation when a more natural phrasing is available.

Copy must remain concise, warm, trustworthy, and premium. Avoid exaggerated claims such as “the best,” “number one,” or guaranteed experiences.

## Content and translation rules

- English is the source language for content structure; Azerbaijani may be used for local-business wording and internal review.
- Arabic copy must be idiomatic Modern Standard Arabic unless the user later requests a specific regional dialect.
- Keep the English and Arabic pages semantically equivalent.
- Do not leave visible English fragments inside Arabic UI except for proper names, social handles, or unavoidable technical terms.
- Use translation keys or structured content rather than duplicating large blocks of JSX/Astro markup.
- Any new user-facing text must be added to both locales.
- Use Arabic-friendly typography and verify line wrapping at narrow mobile widths.

## UX and visual direction

Choose a premium but welcoming travel aesthetic after reviewing the content and stock imagery. The preferred direction is refined, spacious, and image-led rather than corporate or overly decorative. Azerbaijan's landscape, architecture, roads, and hospitality can provide visual context without relying on clichés.

Requirements:

- Make the WhatsApp CTA visible above the fold and repeat it at the end of the page.
- Keep touch targets comfortable on mobile.
- Preserve readable contrast and keyboard focus states.
- Use semantic HTML and accessible labels for icon-only social links.
- Avoid carousels, autoplay video, excessive animation, and UI elements that slow down the first interaction.
- Respect `prefers-reduced-motion`.
- Use a consistent spacing, color, type, button, card, and breakpoint system.

## Images and licensing

- Initial imagery may come from reputable stock sources such as Unsplash or Pexels, subject to their current license terms.
- Prefer images with clear commercial-use permissions and retain source URLs, creator names, license notes, and download dates in a project asset attribution file.
- Do not scrape images from Google Images, tourism websites, social media, or competitor websites.
- Do not use recognizable people, private properties, or branded vehicles in a misleading way.
- Optimize images to WebP/AVIF where practical, provide dimensions, use responsive `srcset`/Astro image processing, and write descriptive localized alt text.
- Stock images are temporary placeholders and should be replaceable without changing page components.

## SEO requirements

SEO is a primary project goal.

- Use Astro static output and generate a sitemap.
- Add locale-aware canonical URLs and `hreflang` links for English and Arabic.
- Set localized title, description, Open Graph, and Twitter metadata.
- Use one clear `h1` per page and a logical heading hierarchy.
- Target natural search intent around Azerbaijan private tours, Azerbaijan tour guide, Arabic-speaking guide in Azerbaijan, airport transfer, and private driver services. Do not keyword-stuff.
- Add appropriate structured data, such as `TravelAgency`/`TouristInformationCenter` only when the available business details support it; otherwise use a more conservative service/schema representation.
- Keep the provider name, address, phone, and social data out of schema until the user supplies accurate values.
- Generate `robots.txt` and ensure the final deployed site has a valid production site URL once a domain is chosen.
- Preserve shareable URLs for both locales. Do not rely on client-only language switching for indexable content.
- Verify Arabic RTL pages, metadata, sitemap entries, broken links, and image alt text before release.

## Contact integrations

Use simple links; do not create a backend contact form.

- WhatsApp: primary CTA using a configurable international phone number and a prefilled, localized message where appropriate.
- Phone: `tel:` link using the supplied number.
- Instagram: configurable profile URL.
- Snapchat: configurable profile URL or username URL once supplied.

Keep all contact values in one configuration/content location so they can be replaced later without searching through components. Never commit secrets or private tokens. A phone number and social handles are public business contact data, but they must not be invented.

## Suggested project structure

Use a clear structure similar to:

```text
src/
  components/
    layout/
    sections/
    ui/
  content/
    en/
    ar/
  data/
    site.ts
    contact.ts
  layouts/
  pages/
    en/index.astro
    ar/index.astro
  styles/
public/
  images/
  favicon.svg
scripts/
  validate-content.*
docs/
  image-attributions.md
.github/workflows/deploy.yml
astro.config.*
package.json
tsconfig.json
```

Adapt this structure to the actual Astro implementation, but keep content, configuration, reusable UI, and page composition separate. Avoid a single oversized page component.

## Development workflow

1. Confirm the approved brand name, hero wording, contact values, and any destination list before treating content as final.
2. Set up Astro and the minimum required dependencies.
3. Build the shared layout, locale routing, metadata, and direction handling.
4. Build the home page from reusable sections.
5. Add responsive styling and accessible interaction states.
6. Add licensed placeholder images and attribution records.
7. Add GitHub Actions deployment for the static Astro build.
8. Run the available build, type-check, lint, link/content checks, and a production preview.
9. Inspect both English and Arabic layouts at mobile, tablet, and desktop widths.

## GitHub Pages deployment

- Use GitHub Actions to install dependencies, build the Astro static output, and publish the generated site.
- Keep the workflow compatible with a repository subpath because a custom domain is not available initially.
- Configure Astro `site` and `base` using repository/deployment values rather than hard-coding assumptions into components.
- The workflow must fail on a build error.
- Do not add server-only adapters or runtime features that GitHub Pages cannot host.
- When a domain is added later, update site URL, canonical metadata, sitemap configuration, and any CNAME/deployment settings together.

## Quality gates

Formal automated testing is not required for the initial project. Still, every meaningful change should be checked with:

- `npm run build`
- TypeScript validation if configured
- link and asset checks where available
- a local production preview
- manual visual inspection of both locales and RTL behavior
- a mobile viewport check before delivery

Do not claim a check passed unless it was actually run. If a check cannot run because dependencies or contact data are missing, report that clearly.

## Scope boundaries

Do not add any of the following without explicit approval:

- backend APIs or databases
- online booking or payment functionality
- authentication or user accounts
- pricing tables
- customer reviews
- maps
- analytics or advertising trackers
- newsletter collection
- fabricated contact details, reviews, destinations, vehicle specifications, certifications, or business claims

When requirements are ambiguous, preserve the simple static-site scope and ask for the missing business information before inventing content.
