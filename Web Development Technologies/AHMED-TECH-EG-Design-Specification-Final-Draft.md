# AHMED.TECH.EG
## Design Specification — Final Draft

**Project:** AHMED.TECH.EG  
**Platform:** Astro 6  
**Languages:** English / Arabic (RTL)  
**Visual direction:** Creative  
**Motion direction:** Balanced Interactive  
**Hero:** Asymmetric Creative  
**Projects:** Creative Bento Grid  
**Background:** Layered Dark  
**Status:** Design direction approved; implementation pending separate approval.

---

## 1. Project vision

Create a premium, creative, bilingual portfolio positioning Ahmed Maher as a Web Specialist focused on website development, performance, management, and SEO.

**Brand:** AHMED.TECH.EG  
**Slogan:** Websites That Drive Growth.  
**Arabic:** مواقع تصنع نمو أعمالك.

The experience should communicate professional credibility, practical technical capability, and business-focused thinking. It must feel art-directed rather than like a generic agency template.

## 2. Brand and visual system

### Colors

| Token | Value | Purpose |
|---|---|---|
| Background Primary | `#080D18` | Main background |
| Background Secondary | `#0D1524` | Alternate sections |
| Surface Primary | `#101A2C` | Cards and panels |
| Surface Elevated | `#162238` | Elevated/hover surfaces |
| Primary Blue | `#2563EB` | Actions |
| Electric Blue | `#60A5FA` | Highlights |
| Orange | `#F97316` | Restrained accent |
| Text Primary | `#F8FAFC` | Headings |
| Text Secondary | `#94A3B8` | Body copy |
| Border | `rgba(148,163,184,0.16)` | Separators |

### Layered Dark strategy

Use controlled background variation: deep navy for Hero, differentiated dark surfaces for Selected Work, primary dark for Services and About, secondary navy for Process, elevated navy/blue for Contact CTA, and the darkest surface for Footer. Avoid excessive gradients, neon effects, and decorative glow everywhere.

### Typography

- English headings: Manrope.
- English body: Inter.
- Arabic: Noto Sans Arabic.

Suggested desktop starting ranges (validate responsively):

| Element | Size |
|---|---:|
| Hero heading | 64–88px |
| Main section heading | 44–60px |
| Subsection heading | 28–36px |
| Card heading | 20–26px |
| Body text | 16–18px |
| Eyebrow | 11–13px |

Use readable line lengths, consistent line heights, responsive scaling, and independent Arabic adjustments. Avoid oversized or artificially narrow headings.

## 3. Layout system

- Desktop: 12-column grid, max content width around 1280px, 40–64px horizontal padding.
- Tablet: 8-column grid, reduced spacing and rebalanced compositions.
- Mobile: 4-column grid, 20–24px padding, touch-friendly controls, and re-composed sections rather than simply shrinking desktop.
- Section headings: target 70–80% width on desktop where appropriate, 85–90% on tablet, 100% on mobile.
- Paragraph width is controlled separately for readability.
- Use a consistent 4px spacing scale. Avoid arbitrary fixed section heights.

## 4. Header and navigation

Desktop areas: brand on the left, centered navigation, language switch and Contact action on the right.

Links: Home, Projects, Services, About, Contact.

Use a refined dark transparent surface, subtle border, optional sticky backdrop blur, clear active state, restrained hover indicator, readable type, keyboard support, and a usable mobile menu. Support both LTR and RTL.

## 5. Hero — Asymmetric Creative

Create a distinctive first impression with an asymmetric composition.

**Left:** availability indicator, role/brand eyebrow, “Websites That Drive Growth.” headline, short business-focused description, “Discuss Your Project” primary CTA, and “Explore Selected Work” secondary CTA.

**Right:** approved professional portrait in a distinctive frame, subtle graphic details, controlled blue depth, and optional verified metadata.

Do not force equal columns. Keep the composition editorial and balanced.

Motion: subtle staggered text entrance, portrait reveal, gentle decorative movement only where useful, and CTA feedback. Respect reduced motion.

Mobile: heading and description first, CTAs below, portrait in a proportional frame, no overlap or clipping. Use the approved portrait without altering facial features or adding text over existing artwork.

## 6. Credibility strip

Place a refined horizontal strip directly below Hero. Potential topics include professional experience, websites managed, projects delivered, and performance optimization experience.

**Only publish metrics supported by documented evidence and approved wording.** If a figure cannot be verified, use a qualitative statement. Use thin borders, clear hierarchy, small icons, balanced spacing, and no exaggerated counters.

## 7. Technology showcase

Show recognizable marks paired with names, not a text-only marquee. Potential technologies, subject to accurate representation: WordPress, Duda, HTML5, CSS3, JavaScript, Elementor, SEO, Webflow, and Squarespace.

Use official brand marks where suitable assets and usage permissions are available; otherwise use restrained text representations. Keep icon sizes and spacing consistent. Optional slow marquee must pause on hover/focus, support reduced motion, and keep information accessible when motion is disabled.

## 8. Selected Work — Creative Bento Grid

Feature:
1. Dubai Property Advisor — primary visual project.
2. SmileCare — complementary project.
3. Logisty — complementary client project.

Use a deliberate asymmetric rhythm, consistent gutters, clear hierarchy, and varied card dimensions.

Each card may include image, category, project name, short description, platform/technology, and a case-study action only when its destination exists.

Interactions: image zoom, subtle elevation, directional arrow movement, visible keyboard focus. Never hide essential information exclusively behind hover.

**Project accuracy**
- Dubai Property Advisor: personal demo, six fictional listings, no live inventory or production booking integration.
- SmileCare: personal WordPress theme demo, fictional clinic content, demo appointment/chat functionality, no real booking/email/SMS integration.
- Logisty: independently completed client project including hosting setup, brand identity, logo, website design/development, content, SEO, service pages, and contact form.

Do not invent results or metrics.

## 9. Services

Four core services:
1. Website Design & Development.
2. Landing Pages & Conversion Funnels.
3. Website Management & Performance.
4. SEO & Content.

Use a creative grid, clear hierarchy, readable headings, restrained numbering/symbols, and subtle surfaces.

Keep Additional Support separate:
- Hosting, Domains & Migration.
- Website Audits & Consultation.
- Visual Design & Brand Support.
- Automation & AI Workflows.

Supporting services must not compete visually with the four core offerings.

## 10. How I Work

Four stages:
1. Understand the Brief.
2. Agree on Structure & Scope.
3. Build & Review.
4. Refine & Handover.

Use a horizontal timeline on desktop and a stacked sequence on mobile. Explain the client journey, not coding steps.

## 11. About

Use a large approved portrait, business-focused headline, concise introduction, core specialization, availability indicator, and LinkedIn/contact destination. Give the image visual weight comparable to the content. Avoid unsupported achievements.

## 12. Contact CTA — The Next Step

Include eyebrow, prominent heading, short supporting statement, and CTA directly below the text. Do not place the button at the opposite edge. Use layered navy with restrained blue accents. The button links to the internal Contact Page.

## 13. Footer

Desktop: three groups—brand block, centered page navigation, and social icon group.

Brand block: logo above “AHMED.TECH.EG” and “Websites That Drive Growth.”

Social destinations: LinkedIn, GitHub, Facebook, Instagram, TikTok, and Email.

Copyright row: thin top border, centered copyright, slightly increased readable size, and no repeated email on the right.

Mobile: centered vertical stack—brand, navigation, social links, copyright. All icon buttons need accessible labels and visible keyboard focus.

## 14. Back to Top

Retain the existing reusable component: fixed bottom-right, circular, appears after meaningful scrolling, returns to top, localized accessible label, keyboard support, reduced-motion support, and mobile safe spacing. Mount through the shared layout.

## 15. Motion system — Balanced Interactive

- Typical interaction: 200–400ms.
- Scroll reveals: approximately 400–700ms.
- Prefer transform and opacity.
- Avoid layout shifts and unnecessary continuous animations.
- Use IntersectionObserver for scroll reveals.
- Avoid heavy animation dependencies without a clear requirement.
- Respect `prefers-reduced-motion`.

| Element | Motion |
|---|---|
| Hero | Staggered text and portrait entrance |
| Technology | Optional slow marquee |
| Projects | Image zoom and card hover |
| Services | Subtle hover feedback |
| Process | Sequential reveal |
| About | Image and text entrance |
| Navigation | Active indicator and short transitions |
| Buttons | Hover, focus, pressed feedback |

Do not animate every element simultaneously.

## 16. Responsive design and accessibility

Test 320, 375, 768, 1024, and 1440px.

Verify no horizontal overflow, clipped headings, overlapping sections, hover-only essential content, keyboard traps, missing focus states, poor contrast, missing image alt text, unlabeled form controls, incorrect heading hierarchy, or broken RTL alignment.

Arabic is a first-class design experience, not an English layout with reversed text.

## 17. Technical implementation principles

Keep the existing Astro 6 architecture where possible:
- Astro components for static presentation.
- Content Collections for case studies.
- TypeScript for structured configuration.
- CSS for lightweight interactions.
- IntersectionObserver for scroll reveal.
- Astro View Transitions only where useful.
- Local fonts and optimized images.

Avoid unnecessary React, unnecessary GSAP, large animation libraries for simple effects, duplicated configuration, hardcoded contact links, unverified claims, and replacing working components without justification. Preserve original assets.

## 18. SEO and performance

Use semantic HTML, localized metadata, canonical URLs, hreflang, Open Graph, sitemap, responsive images, lazy loading below the fold, prioritized Hero portrait loading, local font loading, minimal JavaScript, and prevention of image/font layout shifts.

Configure the production domain before generating final absolute canonical and social URLs.

## 19. Implementation phases

**Phase 0 — Stabilization:** fix runtime/routing, verify four localized routes, no design changes.

**Phase 1 — Design System & Art Direction:** finalize visual specification, layout/typography tokens, review compositions before implementation.

**Phase 2 — Homepage Creative Redesign:** Header, Hero, credibility strip, technology showcase, Selected Work, Services, Process, About, Contact CTA, Footer.

**Phase 3 — Motion System:** scroll reveals, hover interactions, page transitions, accessibility and performance review.

**Phase 4 — Case Studies:** individual pages, Markdown records, galleries, internal linking.

**Phase 5 — SEO & Conversion:** metadata, contact form, privacy/spam protection, conversion tracking.

**Phase 6 — QA & Launch:** responsive, accessibility, performance, content review, production deployment.

Each phase requires a separate prompt and approval before the next phase begins.

## 20. Final acceptance criteria

The final portfolio must:
1. Feel distinctive and professionally art-directed.
2. Communicate Ahmed's positioning clearly.
3. Present real projects accurately.
4. Provide a clear contact path.
5. Work equally well in English and Arabic.
6. Maintain a consistent visual system.
7. Use balanced, purposeful motion.
8. Remain responsive and accessible.
9. Maintain strong loading performance.
10. Avoid unsupported claims and fake interactions.

---

## Approval and implementation status

Approved direction:
- Creative visual direction.
- Balanced Interactive motion.
- Asymmetric Creative Hero.
- Creative Bento Grid projects.
- Layered Dark backgrounds.

This specification is the source of truth for subsequent planning. Implementation must not begin until the separate Phase 1 implementation plan and prompt have been reviewed and explicitly approved.
