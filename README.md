# Yoona website

A responsive website built with Next.js 16, React 19, and Tailwind CSS 4. The homepage, platform, teams, story, resources, pricing, and press pages share one header and footer.

| Route           | Content                                                          |
| --------------- | ---------------------------------------------------------------- |
| `/`             | Homepage and product overview                                    |
| `/platform`     | Build, Decide, and Handoff previews, plus the agent showcase     |
| `/teams`        | Interactive content for creative, merchandising, and brand teams |
| `/about`        | Founder story and leadership/team profiles                       |
| `/resources`    | Journal, whitepaper, Yoonaverse, and newsletter entry points     |
| `/pricing`      | Complete plans, monthly/yearly billing, and workflow overview    |
| `/press`        | Journal and press coverage                                       |
| `/press/[slug]` | Full Yoona article and attributed article excerpts               |

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build
npm start
```

## Page features

- A fixed four-image fashion gallery that rotates through all seven fashion images, fading in one fresh photo every three seconds while the sharp highlight moves to the next position and the others blur. Each position renders only its current photo, and visible images stay distinct. Hover, tap, or keyboard-focus to select an image; pause controls, reduced-motion support, and Pinterest source links are preserved.
- A sticky product belt with jackets moving vertically through a clipped viewport as you scroll, with manual colour selection and a static layout for reduced motion.
- Keyboard-accessible Build, Decide, and Handoff tabs with illustrative workflow previews.
- A keyboard-accessible popular-agents section featuring Yoona’s real analysis screenshots and verified capabilities for trend forecasting, sales confidence, and product optimisation.
- A credited fashion film below the Build preview. It plays muted when visible, pauses offscreen, and offers native playback controls.
- Audience-specific content for creative, merchandising, and brand teams.
- About, whitepaper, demo, and contact sections using Yoona’s existing destinations.
- Leadership and team profiles with all eight published names, roles, and official portraits from Yoona’s About page.
- Shared navigation to actual pages, active-page indicators (including Journal & press on article pages), mobile menu with Escape-to-close and focus return, visible focus states, and a skip link.
- A press journal at `/press`, with full-color floating article-image cards, pause/resume controls, category filters, search, a founder feature, and a downloadable founder story. The journal contains all 81 distinct stories from Yoona’s two press sections. External coverage opens a local preview with an exact excerpt and a full-publisher link underneath. The Yoona-hosted October 10 design article is reproduced locally at `/press/machines-get-creative` using its actual nine paragraphs, original quotation, author and date. All 81 `/press/[slug]` routes remain local reading pages. Forty-nine external previews contain verified short publisher excerpts in their original language; the remaining 31 external previews use clearly labelled published archive excerpts when the relevant original text could not be verified. The six featured entries remain first, followed by 75 archive entries. Search and category filters cover the full collection; cards load 12 at a time with Show more. Repeated links are combined, and retired or repurposed source destinations display only their published archive excerpt without a link back to the old Yoona page. Article headlines and card teasers use the exact published archive wording, without generated summaries. Dates are included only when the original coverage confirms them.
- A Yoonaverse explainer with a clearly dated archive image and a link to the event recap.
- The existing HubSpot newsletter form from Yoona’s live press page, preserving its fields, consent, validation, and confirmation flow. No additional backend credentials are needed; a link to the original signup remains available if the embed is blocked.
- One detailed footer in the root layout for every page, with consistent navigation and prominent Yoona text at the bottom.
- Scroll motion inspired by Raspberry’s public site: eased desktop wheel scrolling, staggered entrance reveals, gentle editorial image drift, and outward movement of the press hero cards. The desktop agent showcase stays pinned while scrolling through its three agents, with crossfading screenshots and working manual/keyboard controls. Touch scrolling remains native; reduced motion restores a static layout.

- A pricing page with four published Yoona plans, a highlighted Premium card, and a Pricing button in the shared footer. The supplied screenshot informs the card design only; monthly and annual prices, all plan inclusions, and terms were verified against https://www.yoona.ai/pricing on 3 December 2026. Signup and demo actions use the published destinations.

## Main files

- `app/page.tsx`: page content and sections.
- `app/components/header.tsx`: shared header and responsive page navigation.
- `app/components/navigation.ts`: primary page labels and destinations.
- `app/components/icons.tsx`: shared icons for header and page content.
- `app/components/page-sections.tsx`: shared introductions and calls to action for dedicated pages.
- `app/components/landing.tsx`: collage and interactive platform/audience sections.
- `app/platform/page.tsx`, `app/teams/page.tsx`, `app/about/page.tsx`, `app/resources/page.tsx`: dedicated page content and metadata.
- `app/components/team.tsx`: leadership and team profiles, rendered on the server.
- `app/components/footer.tsx`: shared site footer, rendered once by `app/layout.tsx`.
- `app/components/scroll-motion.tsx`: shared Lenis scrolling, entrance reveals, and editorial image movement.
- `app/components/use-scroll-story.ts`: desktop pinned agent chapters and manual navigation.
- `app/pricing/page.tsx` and `app/pricing/plans.ts`: plan data, all inclusions, workflow details, and provider destinations; `app/pricing/pricing-cards.tsx` provides the monthly/yearly billing selector.
- `app/press/page.tsx`: press journal, founder feature, and media contact.
- `app/press/journal.tsx`: floating cards, search, and category filters.
- `app/press/newsletter.tsx`: original HubSpot newsletter embed with loading and fallback states.
- `app/press/articles.ts` and `app/press/archive-articles.ts`: source headlines, verbatim archive excerpts, the original Yoona article, publication dates, source status, links, and image credits.
- `app/press/[slug]/page.tsx`: the original local Yoona article, attributed external excerpts, and full-source links.
- `app/press/article-link.tsx`: shared local article-preview links, using routing helpers in `articles.ts`.
- `app/components/styles.ts`: shared Tailwind recipes for containers, headings, section spacing, labels, and links.
- `app/globals.css`: brand tokens, base accessibility styles, and bespoke illustration/scroll effects.
- `docs/styling.md`: styling conventions and the boundary between Tailwind utilities and custom CSS.
- `docs/image-sources.md`: image provenance and design references.
- `docs/press-archive-sources.json`: source URLs and image provenance for the 75 added archive entries.
- `docs/publisher-excerpts.json`: 49 short verbatim publisher passages, source URLs, word counts and verification methods.

The workflow previews are illustrative presentation content. Demo requests, login, whitepaper, and contact actions link to Yoona’s live services.

## Verification

Production build and TypeScript checks. Browser checks cover image loading, workflow tab keyboard navigation, audience selection, static gallery layout, mobile navigation, reduced motion, and horizontal overflow from 320px to 1920px.
