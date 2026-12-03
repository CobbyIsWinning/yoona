# Styling

Use Tailwind utilities on the element being styled. Layout, spacing, typography, surfaces, responsive rules, and interactive states live in `app/page.tsx` and `app/components/landing.tsx`.

## Shared styles

`app/components/styles.ts` contains literal Tailwind recipes for page width, section spacing, section headings, eyebrow labels, and text links. Reuse these when adding sections rather than copying their utilities. Context-specific sizing and spacing stay on the element.

Brand colours and fonts are defined with Tailwind's `@theme` in `app/globals.css`. Prefer named utilities such as `text-copy`, `bg-surface`, and `border-line` when the token fits. The standard Tailwind spacing scale controls the page's dimensions; arbitrary values preserve deliberate editorial sizing and illustration details.

Keep complete class names in source so Tailwind can detect them. For stateful choices, use complete class strings or variants such as `aria-selected:`, `data-[]:`, and `in-[]:`. Avoid constructing utility names from partial strings.

## Responsive behaviour

The custom variants preserve the existing design's inclusive boundaries:

| Variant        | Viewport                                             |
| -------------- | ---------------------------------------------------- |
| `laptop:`      | Width at or below 1100px                             |
| `tablet:`      | Width at or below 800px                              |
| `phone:`       | Width at or below 600px                              |
| `wide:`        | Width at or above 1600px                             |
| `short-phone:` | Width at or below 600px and height at or below 740px |

Unprefixed utilities define the desktop layout. Narrower variants override them in laptop, tablet, then phone order. Keep those shared definitions in `globals.css` when adjusting the site's breakpoints.

## Custom CSS

`app/globals.css` intentionally retains:

- Theme tokens, browser defaults, and accessible focus/motion preferences.
- The decorative orbit illustration, whose geometry belongs together.
- The jacket sprite, mask, scroll height, and transforms driven by JavaScript CSS variables.
- Shared animation keyframes.
- The press journal’s floating image collage: responsive card positions, rotation, animation, and pause states are scoped to `.press-*` classes. The rest of the journal uses Tailwind utilities and full-color photography, with the shared purple focus style.
- Shared scroll choreography: reveal preparation, image drift, and the desktop agent story’s sticky geometry. These coordinate browser scroll position with the components in `scroll-motion.tsx` and `use-scroll-story.ts`.

These are specialised visual effects. New reusable page or component styling should use Tailwind. Semantic class names that remain in JSX identify sections, interaction hooks, or custom artwork; they do not require a matching global CSS rule.

## Shared navigation, footer and newsletter

`app/components/header.tsx` and `app/components/footer.tsx` are rendered by the root layout, outside page-specific wrappers. Every route has the same navigation and detailed footer. Primary navigation uses the actual page destinations in `navigation.ts`; anchors are reserved for contextual links to content within a destination page. The header marks the current page and treats article routes as part of Journal & press. Its active-link component has a Suspense boundary with regular navigation links as the fallback.

The mobile menu opens at the tablet breakpoint, closes when a page link is selected, and returns focus to the toggle on Escape. `page-sections.tsx` provides consistent page introductions and calls to action. Each dedicated page owns its title and description metadata. The footer uses live text for its small brand name and prominent bottom wordmark, sized relative to its container.

The press newsletter uses Yoona’s original HubSpot embed. The surrounding section uses Tailwind with 24px corners. Its readiness callback applies 12px corners to form fields and buttons; the fields, consent, validation, and confirmation remain managed in HubSpot. Editorial image containers use 24px corners, with smaller radii for thumbnails.

## Scroll motion

The reference for motion is https://www.raspberry.ai/. Its public behavior informed the timing and interaction patterns; no reference-site code or assets are shipped.

`ScrollMotion` mounts once in the root layout inside Suspense. Lenis eases wheel input with `lerp: 0.1`; touch input remains native. Anchors use the existing CSS scroll padding and margins to account for the sticky header. Shared programmatic scrolling uses `scrollToPosition` so the jacket and agent controls coordinate with the same scroller.

- `data-motion="reveal"` reveals a leaf block once as it enters the viewport.
- `data-motion="stagger"` reveals a group’s direct children with short offsets.
- `data-scroll-image` applies subtle image drift inside an existing clipped frame on wider screens.

Keep reveal transforms off ancestors of sticky sections. Content stays visible before JavaScript runs, on restored scroll positions, and without JavaScript. Focus reveals a prepared block immediately. Route changes and reduced-motion preference changes clean up observers, animations, and inline properties. The newsletter form itself is excluded from reveal transforms.

The agent story pins only on fine-pointer screens at least 1000px wide and 800px high. Its heading scrolls normally while the existing tab layout stays in view, with three scroll chapters and a progress indicator. Smaller screens, coarse pointers, and reduced motion use the original tab layout without added scroll travel.

## Pricing cards

`app/pricing/page.tsx` uses rounded outer cards, softly inset price panels, raised action panels, and pill buttons inspired by the supplied screenshot. Premium receives the lavender-to-blue accent panel. Four published Yoona plans replace the reference image’s three recruitment plans. The layout uses four columns on desktop, two at the laptop breakpoint, and one on phones.

Monthly and annual rates, complete inclusions, trial and cancellation terms, extra-credit availability, and six workflow summaries live in `app/pricing/plans.ts`, verified against https://www.yoona.ai/pricing on 3 December 2026. The product page links to the original plan details and uses Yoona’s published signup and demo destinations. The monthly/yearly selector in `app/pricing/pricing-cards.tsx` uses purple selected states and shows annual totals when yearly billing is selected. Generation allowances remain monthly. The source’s annual discount claim and monthly equivalents do not consistently match its annual totals, so the interface uses the published annual totals without changing those prices. The yearly tab carries a “Save 10%+” badge; each annual plan shows the exact euro savings compared with twelve monthly payments. Savings calculations use integer cents. Enterprise’s “Studio+” inclusion is retained as published. No screenshot prices or recruitment claims are used.

## Interaction colors

Use the `selection`, `selection-ink`, `selection-soft`, and `selection-line` theme tokens for active navigation, selected workflow and agent tabs, team choices, journal filters, and keyboard focus rings. Selected and hovered controls use purple; the existing decorative palette and garment swatch colors are separate from interaction state.
