# AHMED.TECH.EG --- Personal Portfolio

## Project Master Plan & Implementation Blueprint

**Document version:** 1.4\
**Status:** Project strategy approved; detailed design and content
validation pending\
**Project type:** Custom-coded personal portfolio website\
**Owner:** Ahmed Maher\
**Brand:** AHMED.TECH.EG\
**Primary market:** International clients and employers\
**Working language:** English-first (Arabic version is a future option,
not part of the initial scope)\
**Last updated:** 19 December 2026

------------------------------------------------------------------------

# 1. Project Overview

## 1.1 Vision

Build a new, premium, performance-focused personal portfolio for Ahmed
Maher, coded from the ground up rather than built with WordPress or a
page builder.

The website must communicate that Ahmed is a web specialist who
understands the full website lifecycle: structure, design
implementation, development, performance, SEO, usability, and business
goals.

This is not simply a visual redesign of the previous WordPress
portfolio. It is a new custom-coded portfolio and a demonstration of
practical front-end implementation skills.

## 1.2 Primary positioning

**Web Specialist focused on building high-performing, conversion-focused
digital experiences.**

Supporting brand promise:

> Building better websites that look great, perform fast, and drive
> business growth.

The positioning should be credible and evidence-based. Avoid presenting
Ahmed as a senior software engineer or claiming technologies, outcomes,
or client results that cannot be demonstrated.

## 1.3 Main objectives

1.  Present a credible and memorable professional identity.
2.  Showcase selected real projects through detailed case studies.
3.  Generate qualified freelance inquiries.
4.  Support applications for remote web, WordPress, and website
    operations roles.
5.  Demonstrate custom HTML, CSS, and JavaScript implementation.
6.  Communicate strengths in website performance, SEO, responsive
    design, UX, and CMS platforms.
7.  Provide a fast, accessible, maintainable website that can grow over
    time.

## 1.4 Success criteria

The project is considered successful when:

-   All agreed pages and core user journeys work on desktop, tablet, and
    mobile.
-   Project information, links, screenshots, and claims are accurate.
-   Contact routes work and have been tested end-to-end.
-   Technical SEO fundamentals are implemented.
-   No critical accessibility, responsive, or functional defects remain.
-   Production deployment uses HTTPS and a working custom domain or
    approved launch URL.
-   Performance is measured on the deployed site and significant issues
    are addressed.
-   Ahmed can update project content and basic site information without
    restructuring the application.

------------------------------------------------------------------------

# 2. Approved Creative Direction

These decisions are approved and should not be changed casually during
implementation.

  Area                   Approved direction
  ---------------------- ------------------------------------------------
  Brand                  Evolve the existing AHMED.TECH.EG identity
  Visual style           Dark / Premium
  Motion                 Balanced, purposeful animation
  Build approach         Custom-coded
  Core technologies      HTML5, CSS3, Vanilla JavaScript
  Development tooling    Vite
  Initial language       English-first
  Site structure         Multi-page
  Project presentation   Selected work + individual case studies
  Primary audience       International clients, agencies, and employers

## 2.1 Brand personality

The website should feel:

-   Professional, capable, and dependable.
-   Modern without looking like a generic developer template.
-   Detail-oriented and technically competent.
-   Business-aware, not focused on visuals alone.
-   Clear and confident rather than exaggerated.

## 2.2 Visual references and design principles

The direction is a dark editorial / premium digital portfolio.

Design principles:

-   Strong typography and clear hierarchy.
-   Generous spacing and controlled content width.
-   Consistent grid and alignment.
-   Restrained use of gradients, glow, blur, and decorative effects.
-   Strong project imagery and meaningful screenshots.
-   Consistent buttons, cards, labels, and navigation.
-   Mobile layouts designed intentionally, not merely compressed desktop
    layouts.

Do not copy another portfolio. References may inform visual direction,
but the final design must have its own layout and identity.

------------------------------------------------------------------------

# 3. Brand Design System

## 3.1 Color palette

  -----------------------------------------------------------------------
  Token             Color             Hex               Intended use
  ----------------- ----------------- ----------------- -----------------
  Primary           Navy              `#0F172A`         Main page
  background                                            background

  Interactive blue  Blue              `#2563EB`         Links, primary
                                                        actions, selected
                                                        states

  Brand accent      Orange            `#F97316`         Small highlights
                                                        and emphasis

  Primary text      Off-white         `#F8FAFC`         Main headings and
                                                        body text

  Card surface      Deep navy         `#111C30`         Cards and
                                                        elevated sections

  Secondary text    Slate             `#94A3B8`         Supporting copy
                                                        and metadata
  -----------------------------------------------------------------------

### Color usage rules

-   Navy is the dominant background.
-   Off-white is the primary text color.
-   Blue is used for functional emphasis and primary actions.
-   Orange is a restrained brand accent, not a second primary action
    color everywhere.
-   Secondary text must remain readable against its background.
-   Do not introduce additional accent colors without a documented
    reason.
-   Validate contrast, especially for small text and muted labels.

## 3.2 Typography

  Role       Typeface   Weights
  ---------- ---------- ---------------
  Headings   Manrope    600, 700, 800
  Body       Inter      400, 500, 600

Typography rules:

-   Use a consistent type scale.
-   Use responsive font sizing with `clamp()` where appropriate.
-   Keep paragraph line lengths readable.
-   Avoid excessively tight line-height on large headings.
-   Load only required font weights and subsets.
-   Prefer optimized local font files if licensing and setup permit;
    otherwise use a reliable font provider with appropriate loading
    strategy.

## 3.3 Layout system

Initial layout rules to validate in design:

-   Consistent centered container.
-   Desktop content width target: approximately 1120--1240px.
-   Fluid side padding.
-   Reusable spacing scale.
-   CSS Grid for major page layouts.
-   Flexbox for component alignment.
-   Consistent border radius and border treatment.
-   Responsive breakpoints based on content needs, not device names
    alone.

Suggested initial spacing tokens:

`4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120`

These are starting tokens, not a requirement to use every value.

## 3.4 UI components

Create reusable styles and patterns for:

-   Header and navigation.
-   Mobile navigation.
-   Primary, secondary, and text buttons.
-   Section headings and eyebrow labels.
-   Project cards.
-   Service cards.
-   Skill / technology tags.
-   Experience timeline items.
-   Case study metadata.
-   Image galleries.
-   CTA sections.
-   Footer and social links.
-   Form fields, validation, and feedback states.

------------------------------------------------------------------------

# 4. Audience and User Journeys

## 4.1 Target audiences

### A. Potential clients

Small and medium businesses, startups, agencies, clinics, restaurants,
real estate businesses, logistics companies, and other service
businesses.

They need to understand:

-   What Ahmed can build or improve.
-   Whether he understands their business needs.
-   Whether relevant work exists in the portfolio.
-   How to discuss a project.

### B. Hiring managers and agencies

They need to understand:

-   Ahmed's practical website experience.
-   CMS and front-end capabilities.
-   Experience with ongoing website management.
-   Quality of implementation and problem-solving.
-   Whether his experience matches the role.

## 4.2 Primary user journeys

**Client journey**

Home → Selected Work → Relevant Case Study → Services / Approach →
Contact

**Recruiter journey**

Home → About / Experience → Skills → Projects → CV or LinkedIn → Contact

**Returning visitor journey**

Home or Project URL → Case Study → Contact / Social Profile

Each page should have a clear next action. Avoid forcing users through
unnecessary steps.

------------------------------------------------------------------------

# 5. Website Architecture and Scope

## 5.1 Initial sitemap

  -------------------------------------------------------------------------------------
  Page                    URL suggestion                        Purpose
  ----------------------- ------------------------------------- -----------------------
  Home                    `/`                                   Positioning, proof,
                                                                selected work,
                                                                conversion

  About                   `/about/`                             Background, experience,
                                                                approach

  Services                `/services/`                          Services and business
                                                                outcomes

  Projects                `/projects/`                          All selected projects

  Logisty Case Study      `/projects/logisty/`                  Detailed project story

  SmileCare Case Study    `/projects/smilecare/`                Detailed project story

  Dubai Property Advisor  `/projects/dubai-property-advisor/`   Detailed project story
  Case Study                                                    

  Contact                 `/contact/`                           Inquiry and contact
                                                                options
  -------------------------------------------------------------------------------------

The exact URL structure may be adjusted before implementation, but
should remain stable after launch.

## 5.2 Homepage section order and implementation readiness

The approved implementation reference is
`Web Development Technologies/AHMED-TECH-EG-Homepage-Final-Specification.md`,
with the verified environment, asset paths, content constraints, and
readiness gates in
`Web Development Technologies/AHMED-TECH-EG-Pre-Implementation-Audit.md`.
The audit takes precedence where the older specification still says that
WhatsApp, local fonts, or the portrait are missing or pending.

The approved order is:

1. Header / Navigation
2. Hero
3. Selected Work
4. Services
5. Process
6. About
7. Contact CTA
8. Footer

Confirmed for implementation:

- Use the official slogan **Websites That Drive Growth. / مواقع تصنع
  نمو أعمالك.** and approved bilingual supporting statement.
- Use `public/images/optimized/profile/Ahmed Tech Portfolio
  Portrait.webp`; preserve proportions and all important artwork, do not
  overlay duplicate “WEB DEVELOPER” text, and keep its embedded lettering
  readable on desktop and mobile.
- Use the existing `my logo/` variants as mapped in the final
  specification and audit. Do not create, rename, crop, or modify the
  original logos or intro video. The logo intro is first-visit only,
  content must remain immediately available, transitions start at
  300–500 ms and must be validated, and `prefers-reduced-motion` must be
  honored.
- Display **Available for New Projects / متاح لاستقبال مشاريع جديدة**
  with restrained, static styling and no response-time promise.
- Use the approved four-step Process and approved bilingual copy.
- Feature, in order: Dubai Property Advisor (personal demo), SmileCare
  (fictional personal theme demo), and Logisty (client project).
  Ahmed confirms that he personally handled Logisty hosting setup, brand
  identity/logo, design and development, content, SEO, service pages, and
  contact form, and that it was independently completed from the ground
  up. Do not invent measured outcomes. Verify external destinations and
  align the case-study record before publishing its detailed page.
- Use the approved four core services and four supporting services in
  `AHMED-TECH-EG-Services-Content.md`. Keep Webflow and Squarespace at
  junior-level prominence. Do not publish unverified 250+, 30%, or
  eight-articles-per-day claims.
- Use the Premium Dark Editorial direction: dark navy/charcoal,
  electric blue as primary accent, minimal orange, Manrope headings,
  Inter body, and Noto Sans Arabic for Arabic. The two approved SVGs are
  retained as visual references; their legacy metrics, generic copy, and
  orange-heavy emphasis are not approved homepage content.

The existing Astro project is ready for controlled homepage
implementation. Public launch remains gated on the unresolved route map,
form account/provider and privacy setup, project link checks, a production
asset allowlist (the current `public/` build output is about 159 MB and
includes font archives/source formats), and implementation QA recorded in
the pre-implementation audit.

## 5.3 About page

Suggested sections:

1.  Short professional introduction.
2.  Professional background and career path.
3.  Areas of expertise.
4.  Tools and platforms.
5.  Working principles.
6.  Experience highlights.
7.  CTA.

The page should focus on relevant professional information. Avoid
unnecessary personal details.

## 5.4 Services section — approved strategy

The Services section supports the brand position **Websites That Drive
Growth.** It should explain the practical value of the work, use clear
client-facing language, and avoid promising outcomes that have not been
measured.

### Content hierarchy

1.  Present the four core services first and with the strongest visual
    emphasis.
2.  Present the four supporting services separately under **Additional
    Support** with lower visual emphasis.
3.  Use concise descriptions that explain what the service helps a
    client build, improve, or manage.
4.  Keep platform and tool details subordinate to the service value.
5.  Use one clear inquiry CTA: **Discuss Your Project / ناقش مشروعك**.

### Core services

**Website Design & Development**

-   EN: Build business websites with WordPress, custom themes and
    features, Elementor, or Duda. Includes responsive redesigns,
    Figma/PSD implementation, and Arabic-English RTL websites.
-   AR: إنشاء مواقع الأعمال باستخدام ووردبريس والقوالب والخصائص
    المخصصة وElementor أو Duda. ويشمل ذلك إعادة التصميم المتجاوبة،
    وتحويل تصاميم Figma وPSD إلى مواقع، ودعم العربية والإنجليزية
    باتجاه RTL.

**Landing Pages & Conversion Funnels**

-   EN: Create focused landing pages and multi-step funnels that
    organize the message and guide visitors toward a clear next step.
-   AR: إنشاء صفحات هبوط ومسارات متعددة الخطوات تنظّم الرسالة وتوجّه
    الزائر نحو الخطوة التالية بوضوح.

**Website Management & Performance**

-   EN: Maintain and improve existing websites through content and
    security updates, troubleshooting, plugin management, and
    performance analysis.
-   AR: صيانة المواقع القائمة وتحسينها من خلال تحديث المحتوى والأمان،
    ومعالجة المشكلات، وإدارة الإضافات، وتحليل الأداء.

**SEO & Content**

-   EN: Improve on-page and technical SEO through keyword research,
    SEO content, metadata, schema, internal links, image SEO, and
    search-console setup.
-   AR: تحسين SEO داخل الموقع والجوانب التقنية من خلال بحث الكلمات
    المفتاحية، ومحتوى SEO، وبيانات الصفحات، وSchema، والروابط الداخلية،
    وتحسين الصور، وإعداد أدوات مشرفي المواقع.

### Additional Support

**Hosting, Domains & Migration**

-   EN: Handle hosting setup, domain and DNS/SSL configuration, backups,
    recovery, and website transfers.
-   AR: إعداد الاستضافة والنطاقات وDNS وSSL، والنسخ الاحتياطي
    والاستعادة ونقل المواقع.

**Website Audits & Consultation**

-   EN: Review UX/UI, content, and SEO, then provide prioritized
    recommendations. Assess and fix issues in AI-generated websites.
-   AR: مراجعة تجربة المستخدم والواجهات والمحتوى وSEO، ثم تقديم
    توصيات مرتبة حسب الأولوية. وتشمل أيضًا مراجعة المواقع المنشأة
    بالذكاء الاصطناعي ومعالجة مشكلاتها.

**Visual Design & Brand Support**

-   EN: Create visual identities, logos, marketing materials, website
    layouts, social media assets, and video edits.
-   AR: تصميم الهويات البصرية والشعارات والمواد التسويقية وتخطيطات
    المواقع ومواد التواصل الاجتماعي ومونتاج الفيديو.

**Automation & AI Workflows**

-   EN: Connect everyday tools through automations and create
    AI-assisted workflows for repeatable tasks.
-   AR: ربط الأدوات اليومية من خلال الأتمتة وإنشاء مسارات عمل مدعومة
    بالذكاء الاصطناعي للمهام المتكررة.

### Scope and credibility rules

-   Webflow and Squarespace are junior-level capabilities. Keep them in
    supporting platform details, not among the primary service claims.
-   Custom WordPress functionality and search/comparison experiences
    may be described within Website Design & Development. Label the
    SmileCare appointment flow and Dubai Property Advisor as demos;
    Dubai Property Advisor is not a live real-estate platform and must
    not be described as using live listings or production integrations.
-   Do not publish the unverified figures **250+ websites**, **up to
    30% speed improvement**, or **about 8 SEO articles per day** until
    their definitions and supporting evidence are confirmed.
-   Do not imply guaranteed search rankings, conversion gains, speed
    results, or business outcomes.
-   The implementation-ready copy and service-scope mapping are in
    `Web Development Technologies/AHMED-TECH-EG-Services-Content.md`.

The visual presentation follows the approved Premium Dark Editorial
direction. Core services remain dominant; Additional Support is clearly
secondary. Service details should connect to relevant project examples
where available and conclude with a clear inquiry CTA.

## 5.5 Projects page

The projects overview should include:

-   Strong project thumbnails.
-   Project name and category.
-   Short project summary.
-   Main platform / technologies.
-   Clear link to the case study.
-   Optional filters only if there are enough projects to justify them.

Avoid decorative filters that add complexity but do not improve
discovery.

## 5.6 Case study template

Every project case study should follow a consistent structure:

1.  Project hero and summary.
2.  Project type, role, platform, and scope.
3.  Background / project context.
4.  Challenge or problem.
5.  Goals and constraints.
6.  Strategy and approach.
7.  Design and development decisions.
8.  Key features and implementation details.
9.  Responsive behavior.
10. Performance / SEO / accessibility considerations where relevant.
11. Screenshots or visual walkthrough.
12. Verified outcome or deliverables.
13. Next project CTA.
14. Contact CTA.

Only claim work that Ahmed personally completed or clearly identify team
contributions.

------------------------------------------------------------------------

# 6. Initial Project Inventory

These are candidate featured projects based on existing project work.
Final publication depends on validating live URLs, screenshots,
ownership, and accurate project details.

## 6.1 Logisty

**Working title:** Logisty --- Logistics & Customs Clearance Website

Known project information:

-   WordPress website.
-   Arabic and English.
-   12 pages.
-   Logistics and customs clearance business.

Potential case study angles:

-   Bilingual information architecture.
-   Arabic RTL and English LTR presentation.
-   Service communication and navigation.
-   Responsive implementation.
-   Clear conversion paths.

Required before publication:

-   Live demo URL.
-   Final desktop and mobile screenshots.
-   Confirmed list of pages and features.
-   Exact role and work completed by Ahmed.
-   Confirmed plugins / theme / implementation method.
-   Any measurable outcomes, if available.

## 6.2 SmileCare Dental Clinic

**Working title:** SmileCare --- Dental Clinic Website

Known project information:

-   Dental clinic demo project.
-   Custom WordPress theme named `smilecare-theme`.
-   Custom theme files include `style.css`, `functions.php`,
    `header.php`, `footer.php`, `front-page.php`, `index.php`, and
    template parts.
-   Local development using LocalWP.
-   Brand colors include navy, blue, teal, and slate.
-   Manrope headings and Inter body typography.

Potential case study angles:

-   Custom theme development.
-   Dental clinic user experience.
-   Mobile-first presentation.
-   Service and appointment conversion paths.
-   Structured theme architecture.

Required before publication:

-   Public demo URL or a clearly labelled preview.
-   Final screenshots.
-   Confirmed feature list.
-   Exact status: concept, demo, or live client project.
-   Confirmed implementation details and any limitations.

Do not present a demo as a live client deployment.

## 6.3 Dubai Property Advisor

**Working title:** Dubai Property Advisor --- Real Estate Digital
Experience

Known project context:

-   Real estate-oriented digital experience.
-   Interactive user journey involving Buy / Rent intent.
-   User feedback highlighted the value of answering the visitor's
    initial question before asking for additional information.

Potential case study angles:

-   User journey design.
-   Reducing friction in the initial interaction.
-   Conditional information / budget flow.
-   Real estate inquiry experience.

Required before publication:

-   Exact live demo URL.
-   Confirmed technology stack.
-   Screenshots of the actual experience.
-   Full feature and interaction list.
-   Ahmed's role and implementation scope.

## 6.4 Additional work

Potential additional projects can be added after reviewing the current
portfolio and available assets. Do not fill the portfolio with weak or
repetitive examples merely to increase the project count.

------------------------------------------------------------------------

# 7. Technology Stack

## 7.1 Approved core stack

  Technology           Role                                     Decision
  -------------------- ---------------------------------------- ----------
  HTML5                Semantic page structure                  Required
  CSS3                 Layout, design system, responsive UI     Required
  Vanilla JavaScript   Interactions and UI behavior             Required
  Vite                 Local development and production build   Required

## 7.2 Supporting libraries

  -----------------------------------------------------------------------
  Library                 Intended use            Usage rule
  ----------------------- ----------------------- -----------------------
  GSAP                    Purposeful motion and   Use only where it adds
                          scroll-triggered        value
                          animation               

  GSAP ScrollTrigger      Scroll-based animation  Avoid excessive
                                                  triggers

  Lenis                   Smooth scrolling        Must respect
                                                  reduced-motion
                                                  preferences and
                                                  usability

  Swiper.js               Project / testimonial   Do not add if a static
                          sliders if needed       grid is better

  Lucide Icons            Consistent interface    Use a small, consistent
                          icons                   icon set
  -----------------------------------------------------------------------

Official references:

-   Vite: https://vite.dev/
-   GSAP: https://gsap.com/
-   ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
-   Lenis: https://lenis.darkroom.engineering/
-   Swiper: https://swiperjs.com/
-   Lucide: https://lucide.dev/

## 7.3 Deliberate exclusions from initial scope

Do not add these without a clear requirement:

-   React.
-   Next.js.
-   A backend or database.
-   User accounts or authentication.
-   Complex CMS integration.
-   Heavy 3D libraries.
-   Large animation frameworks in addition to the selected motion stack.
-   Unnecessary component libraries.

The goal is a well-structured, custom-coded portfolio, not a complicated
application.

## 7.4 Library selection rules

-   Start with native browser capabilities.
-   Add a dependency only when it solves a real problem.
-   Check bundle size, maintenance status, licensing, and compatibility.
-   Avoid loading a library on pages that do not need it.
-   Keep the site functional if an animation fails.
-   Prefer progressive enhancement.

------------------------------------------------------------------------

# 8. Code Architecture

## 8.1 Proposed initial structure

``` text
ahmed-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
├── public/
│   ├── favicon/
│   ├── images/
│   ├── fonts/
│   ├── robots.txt
│   └── site.webmanifest
└── src/
    ├── css/
    │   ├── reset.css
    │   ├── variables.css
    │   ├── typography.css
    │   ├── global.css
    │   ├── layout.css
    │   ├── components.css
    │   ├── animations.css
    │   └── responsive.css
    ├── js/
    │   ├── main.js
    │   ├── navigation.js
    │   ├── animations.js
    │   ├── interactions.js
    │   └── utilities.js
    ├── assets/
    │   └── project-media/
    └── pages/
        ├── about.html
        ├── services.html
        ├── projects.html
        ├── contact.html
        └── projects/
            ├── logisty.html
            ├── smilecare.html
            └── dubai-property-advisor.html
```

This structure is a starting proposal. Before creating files, confirm
how Vite will handle multiple HTML entry points and shared CSS /
JavaScript. Do not duplicate the same header, footer, or components
unnecessarily.

If repeated markup becomes difficult to maintain, choose a lightweight
templating or component strategy deliberately. Do not introduce a
framework without reviewing the trade-off first.

## 8.2 Code quality rules

-   Use clear, descriptive file and variable names.
-   Keep CSS organized by tokens, base styles, layout, components, and
    responsive behavior.
-   Avoid giant CSS and JavaScript files.
-   Scope component-specific styles where practical.
-   Avoid inline styles except for justified dynamic values.
-   Avoid duplicated markup and repeated magic numbers.
-   Use semantic elements.
-   Add comments for non-obvious logic, not for every line.
-   Keep JavaScript modular.
-   Handle missing elements safely.
-   Use event delegation where appropriate.
-   Avoid global variables.
-   Ensure console is free of project-caused errors and warnings.

## 8.3 Git workflow

Use Git from the beginning.

Suggested branches:

-   `main`: production-ready code.
-   `develop`: integration branch if the project complexity warrants it.
-   `feature/...`: focused implementation work.

Suggested commit style:

-   `chore: initialize Vite project`
-   `feat: build responsive navigation`
-   `feat: add homepage hero`
-   `feat: implement project case studies`
-   `fix: improve mobile navigation`
-   `perf: optimize project images`
-   `seo: add page metadata`

Commit small, logical changes. Do not wait until the end to create the
first commit.

------------------------------------------------------------------------

# 9. Motion and Interaction Specification

## 9.1 Motion principles

Motion level: **Balanced**.

Motion should clarify hierarchy, provide feedback, and improve perceived
quality. It should never obstruct reading or navigation.

Approved potential interactions:

-   Subtle hero text entrance.
-   Small section reveal on scroll.
-   Project card hover feedback.
-   Button hover and focus states.
-   Mobile navigation open / close.
-   Small image transitions.
-   Optional project carousel if justified.

## 9.2 Motion restrictions

-   No forced scroll hijacking.
-   No long intro that delays access to content.
-   No continuous decorative animation without purpose.
-   No cursor effects that make basic navigation harder.
-   No animation that causes layout shift.
-   No essential content hidden permanently when JavaScript is
    unavailable.
-   Respect `prefers-reduced-motion`.
-   Test on lower-powered mobile devices.

## 9.3 Interaction behavior

Every interactive element must have:

-   A clear purpose.
-   A visible hover state where applicable.
-   A keyboard focus state.
-   A usable touch target.
-   An accessible name or label.
-   A working destination or action.

------------------------------------------------------------------------

# 10. Content Strategy and Copywriting

## 10.1 Voice and tone

-   Professional.
-   Clear.
-   Confident.
-   Practical.
-   Business-oriented.
-   Human and direct.

Avoid buzzwords such as "revolutionary", "world-class", or
"cutting-edge" unless there is specific evidence.

## 10.2 Content principles

-   Explain the business value, not just the tool used.
-   Use specific project details.
-   Prefer evidence over generic claims.
-   Keep paragraphs concise.
-   Use clear calls to action.
-   Avoid keyword stuffing.
-   Maintain consistent terminology across all pages.

## 10.3 Claims that need verification

Before publishing, confirm:

-   Exact years of experience.
-   Exact number of websites managed / maintained.
-   Exact number of completed projects.
-   Any page-speed improvement percentages.
-   Any SEO ranking claims.
-   Any weekly publishing volume.
-   Whether work was individual, collaborative, agency-based, or a demo.

Historical profile versions contain differing experience and
website-count figures. Select one accurate, current, defensible version
before writing the final copy.

## 10.4 Required content assets

-   Professional introduction.
-   Short and long biography.
-   Service descriptions.
-   Project summaries.
-   Case study content.
-   Experience timeline.
-   Technology list.
-   Contact email.
-   LinkedIn URL.
-   GitHub URL.
-   Portfolio / demo URLs.
-   CV download, if approved.
-   Profile photograph, only if desired.
-   Favicon and social-sharing image.

------------------------------------------------------------------------

# 11. SEO Specification

## 11.1 Technical SEO

Every indexable page should have:

-   Unique and descriptive `<title>`.
-   Unique meta description.
-   One clear primary H1.
-   Logical H2 / H3 structure.
-   Canonical URL.
-   Descriptive URL slug.
-   Descriptive image alt text.
-   Internal links.
-   Open Graph metadata.
-   Appropriate Twitter / social card metadata.
-   Crawlable navigation and content.
-   XML sitemap.
-   `robots.txt`.
-   Correct status codes.
-   HTTPS.
-   No accidental `noindex` on production pages.

## 11.2 Structured data

Use only schema types that accurately describe the content.

Potential types:

-   `Person` for the personal profile.
-   `WebSite` for the website.
-   `WebPage` for individual pages.
-   `BreadcrumbList` where breadcrumbs are implemented.
-   `CreativeWork` or a more specific suitable type for project work,
    only where the content qualifies.

Validate structured data before launch. Do not add ratings, reviews, or
business claims that do not exist.

## 11.3 Keyword direction

Initial topic themes to research:

-   WordPress Developer.
-   Website Developer.
-   Web Specialist.
-   Website Performance Optimization.
-   WordPress Website Development.
-   Website Redesign.
-   Technical SEO.
-   Responsive Website Development.

The website should prioritize clarity and conversion over repeating
exact-match phrases unnaturally. Final targeting depends on the markets
and services selected.

## 11.4 International targeting

Initial site language is English-first.

-   Set the document language to English.
-   Use consistent spelling conventions.
-   Do not add `hreflang` until a real alternate-language version
    exists.
-   If Arabic is added later, implement proper RTL layout and
    language-specific metadata rather than translating only the visible
    text.

------------------------------------------------------------------------

# 12. Performance Specification

Performance is a core project requirement.

## 12.1 Implementation practices

-   Optimize images and use WebP / AVIF where supported.
-   Define image dimensions or aspect ratios to prevent layout shift.
-   Lazy-load below-the-fold images.
-   Do not lazy-load the main hero image if it is the LCP element.
-   Use responsive images with `srcset` and `sizes` where appropriate.
-   Minimize JavaScript.
-   Load scripts with appropriate module / defer behavior.
-   Avoid unnecessary third-party scripts.
-   Use font-display strategies that minimize invisible text.
-   Avoid large background videos.
-   Minimize layout shifts.
-   Use caching and compression provided by the hosting platform.
-   Keep animations transform / opacity-based where possible.

## 12.2 Core Web Vitals

Measure the deployed website using current Lighthouse and PageSpeed
Insights tools.

Targets:

  Metric   Good target
  -------- ---------------------
  LCP      2.5 seconds or less
  INP      200 ms or less
  CLS      0.1 or less

These are targets, not guaranteed outcomes. Test both mobile and desktop
and prioritize real bottlenecks.

Tools:

-   PageSpeed Insights: https://pagespeed.web.dev/
-   Lighthouse: https://developer.chrome.com/docs/lighthouse/
-   WebPageTest: https://www.webpagetest.org/

------------------------------------------------------------------------

# 13. Accessibility Specification

Target: practical WCAG 2.2 AA-aligned implementation where applicable.

Checklist:

-   Semantic landmarks.
-   Logical heading hierarchy.
-   Keyboard-accessible navigation.
-   Visible focus indicators.
-   Sufficient text contrast.
-   Form labels and useful error messages.
-   Descriptive link text.
-   Alt text for meaningful images.
-   Decorative images ignored by assistive technology.
-   Reduced-motion support.
-   No color-only communication.
-   Touch-friendly controls.
-   Correct button and link semantics.
-   Mobile menu state communicated accessibly.

Test with keyboard navigation and automated accessibility tools, then
manually review key flows.

------------------------------------------------------------------------

# 14. Contact and Conversion

## 14.1 Primary contact paths

The approved portfolio contact strategy has two destinations:

-   **WhatsApp Business** for direct, quick conversations.
-   **Internal Contact Page** for visitors who prefer to submit a
    structured project inquiry. Include WhatsApp Business on that page
    as an alternative contact option.

Use these CTA destinations and labels consistently:

  Placement          English label             Arabic label                 Destination
  ------------------ ------------------------- --------------------------- -------------------------
  Hero primary       Discuss Your Project      ناقش مشروعك                  WhatsApp Business
  Hero secondary     Explore Selected Work     استعرض المشاريع المختارة    Projects section or page
  Contact section    Get in Touch              تواصل معي                    Internal Contact Page

Confirmed WhatsApp Business destination: `https://api.whatsapp.com/send?phone=201066050658`
(alternate: `https://wa.me/201066050658`), as listed in
`Web Development Technologies/ahmed-maher-links.md` and confirmed by
Ahmed. Email: `ahmedmaher88103@gmail.com`. During implementation, keep
the WhatsApp destination in one centralized public project setting (the
proposed location is `src/data/site.ts`) and have every CTA read it.
Do not duplicate the URL across components. This click-to-chat URL is
public configuration, not a private credential.

## 14.2 Contact form requirements

If a form is included:

-   Clear fields and labels.
-   Required-field validation.
-   Email validation.
-   Spam protection appropriate to the chosen implementation.
-   Clear success and error states.
-   Secure form handling.
-   Privacy notice if personal data is collected.
-   Test actual delivery, not just the front-end success message.

A static HTML form does not send email by itself. Before implementation,
choose a real form endpoint or backend solution and test it. Do not
expose private API keys in client-side JavaScript.

## 14.3 Conversion rules

-   One primary CTA per major section.
-   Contact options visible without overwhelming the interface.
-   The hero primary CTA opens WhatsApp Business; its secondary CTA
    leads to the Projects section or page.
-   The Contact section CTA leads to the internal Contact Page, which
    offers WhatsApp Business as an alternative.
-   Project pages should link to the next relevant project and contact
    route.
-   Avoid intrusive popups.
-   Do not invent testimonials or client logos.

------------------------------------------------------------------------

# 15. Security and Privacy

-   Use HTTPS.
-   Do not commit secrets, tokens, or private keys.
-   Keep `.env` files out of Git.
-   Use environment variables only for build / server-side secrets where
    appropriate.
-   Do not put private API credentials in browser JavaScript.
-   Minimize third-party scripts and data collection.
-   Add a privacy notice if forms or analytics collect personal
    information.
-   Use reputable form and hosting providers.
-   Keep dependencies updated.
-   Review external links and embeds.
-   Avoid collecting data that is not needed.

------------------------------------------------------------------------

# 16. Analytics and Measurement

Analytics are optional for launch and should be added only with a clear
purpose.

Potential measurements:

-   Project case study visits.
-   Contact CTA clicks.
-   Email link clicks.
-   WhatsApp clicks, if enabled.
-   CV downloads, if provided.
-   Contact form submissions.

Choose a privacy-conscious analytics solution and comply with applicable
consent / privacy requirements. Do not add analytics merely because it
is common.

------------------------------------------------------------------------

# 17. Development, Testing, and Quality Assurance

## 17.1 Browser testing

At minimum, test current versions of:

-   Chrome.
-   Edge.
-   Firefox.
-   Safari where accessible.

## 17.2 Responsive testing

Test representative widths:

-   Small mobile: approximately 320--375px.
-   Standard mobile: approximately 390--430px.
-   Tablet: approximately 768px.
-   Laptop: approximately 1024--1440px.
-   Large desktop: 1440px and above.

Also test intermediate widths and real device behavior where possible.

## 17.3 Functional QA

-   Navigation links.
-   Mobile menu.
-   CTA destinations.
-   Project links.
-   Case study navigation.
-   Contact form delivery.
-   Email and social links.
-   CV download if included.
-   404 page.
-   Browser refresh on nested URLs.
-   Direct access to each case study URL.
-   Keyboard navigation.
-   Reduced-motion mode.
-   Images and fonts loading.
-   No broken links.
-   No console errors.

## 17.4 Content QA

-   Correct spelling and grammar.
-   Accurate experience claims.
-   Accurate project descriptions.
-   Correct role attribution.
-   Correct technology lists.
-   No placeholder text.
-   No unapproved client information.
-   No broken external links.
-   No misleading demo / live project labels.

------------------------------------------------------------------------

# 18. Deployment and Launch

## 18.1 Hosting selection

Choose a hosting platform that supports static websites and custom
domains.

Evaluate:

-   Free or affordable starting tier.
-   Custom domain support.
-   HTTPS.
-   Git-based deployment.
-   Build command and output directory configuration.
-   Redirect and header configuration.
-   Deployment previews.
-   Ability to manage DNS.
-   Long-term pricing and limits.

Possible platforms to evaluate:

-   Cloudflare Pages: https://pages.cloudflare.com/
-   Netlify: https://www.netlify.com/
-   Vercel: https://vercel.com/

Final hosting choice is **not yet approved**. Compare the current plans
and requirements at the time of deployment.

## 18.2 Build and deployment workflow

Typical Vite workflow:

``` bash
npm install
npm run dev
npm run build
npm run preview
```

Expected production output directory:

``` text
dist/
```

Confirm the actual `package.json` scripts and Vite configuration before
relying on these commands.

## 18.3 Domain and DNS

Before launch:

-   Confirm the domain to use.
-   Confirm registrar access.
-   Configure DNS according to the selected host's current instructions.
-   Enable HTTPS.
-   Choose canonical host (`www` or non-`www`).
-   Redirect the alternate host.
-   Confirm trailing slash behavior.
-   Test nested route refreshes and 404 behavior.

The existing portfolio URL is:

https://live-ahmed-tech-eg.pantheonsite.io/

This is the known current WordPress portfolio URL, not an approved new
production domain. Decide whether to retain it temporarily, use a new
domain, or redirect it after the new site is ready.

## 18.4 Launch checklist

-   [ ] Production build succeeds.
-   [ ] All pages load.
-   [ ] HTTPS works.
-   [ ] Canonical domain works.
-   [ ] Alternate host redirects correctly.
-   [ ] Sitemap is available.
-   [ ] Robots file is correct.
-   [ ] Metadata is complete.
-   [ ] Structured data validates.
-   [ ] Contact route is tested.
-   [ ] Mobile QA is complete.
-   [ ] Lighthouse / PageSpeed reviewed.
-   [ ] No critical accessibility issues.
-   [ ] No broken links.
-   [ ] Analytics configured if approved.
-   [ ] Search Console configured if approved.
-   [ ] Social sharing preview checked.
-   [ ] Favicon and 404 page are present.
-   [ ] Git repository is clean and pushed.
-   [ ] Backup / rollback approach is understood.

------------------------------------------------------------------------

# 19. Project Phases and Deliverables

Work should proceed sequentially. Do not move to the next phase while
critical decisions or acceptance criteria in the current phase remain
unresolved.

## Phase 0 --- Discovery and Project Lock

**Purpose:** Confirm scope, facts, assets, and constraints.

Tasks:

-   Confirm the final positioning.
-   Confirm target audience priorities.
-   Confirm initial language.
-   Audit the existing portfolio and project links.
-   Confirm project inventory.
-   Gather screenshots, logos, and media.
-   Confirm experience and performance claims.
-   Record the approved contact strategy and obtain the WhatsApp
    destination for centralized configuration.
-   Confirm domain and hosting constraints.

Deliverables:

-   Approved project brief.
-   Verified content and asset inventory.
-   Final scope and exclusions.
-   Open questions log.

Exit criteria:

-   No critical unknowns about what is being built.
-   Featured projects have verified facts and usable assets, or are
    clearly marked as pending.

## Phase 1 --- Strategy and Information Architecture

**Purpose:** Finalize content hierarchy and page structure.

Tasks:

-   Finalize sitemap.
-   Define navigation.
-   Define each page's objective.
-   Map primary user journeys.
-   Define CTAs.
-   Draft page-by-page content outlines.
-   Define case study template.

Deliverables:

-   Sitemap.
-   User journey map.
-   Page section outlines.
-   Content requirements checklist.

Exit criteria:

-   Every page has a clear audience, purpose, and next action.

## Phase 2 --- Visual Design

**Purpose:** Convert the approved creative direction into a detailed
design system and responsive layouts.

Tasks:

-   Create design tokens.
-   Define grid and spacing.
-   Define typography scale.
-   Design navigation and footer.
-   Design homepage wireframe.
-   Design homepage high-fidelity UI.
-   Design reusable components.
-   Design mobile and tablet layouts.
-   Design project and case study templates.
-   Review accessibility and contrast.

Deliverables:

-   Design system.
-   Homepage wireframe.
-   Approved homepage design.
-   Inner page templates.
-   Responsive specifications.
-   Interaction notes.

Exit criteria:

-   All core page templates and responsive behaviors are approved before
    full implementation.

## Phase 3 --- Project Setup and Foundation

**Purpose:** Establish a reliable codebase.

Tasks:

-   Create repository.
-   Initialize Vite.
-   Configure HTML entry points.
-   Set up CSS tokens and base styles.
-   Set up shared JavaScript modules.
-   Add required dependencies only.
-   Configure asset directories.
-   Create README and development instructions.
-   Establish Git workflow.

Deliverables:

-   Working local project.
-   Initial folder structure.
-   Reusable base styles.
-   Development and build scripts.

Exit criteria:

-   Local development and production build both work.

## Phase 4 --- Core UI Development

**Purpose:** Build the shared interface and page layouts.

Tasks:

-   Header and navigation.
-   Mobile menu.
-   Footer.
-   Buttons and reusable UI elements.
-   Homepage sections.
-   About page.
-   Services page.
-   Projects overview.
-   Contact page.
-   Responsive implementation.

Deliverables:

-   Functional page layouts.
-   Reusable components / patterns.
-   Responsive UI.

Exit criteria:

-   All core pages are navigable and structurally complete.

## Phase 5 --- Project Case Studies and Content

**Purpose:** Turn project work into clear, evidence-based portfolio
stories.

Tasks:

-   Finalize project content.
-   Prepare and optimize screenshots.
-   Build case study pages.
-   Add internal links.
-   Add project metadata.
-   Verify every project claim.
-   Add related project navigation.

Deliverables:

-   Featured case studies.
-   Optimized media assets.
-   Verified project content.

Exit criteria:

-   Every featured project has accurate copy, working links, and
    sufficient visual evidence.

## Phase 6 --- Motion and Interaction

**Purpose:** Add purposeful interactions after the static experience is
stable.

Tasks:

-   Add selected GSAP animations.
-   Add ScrollTrigger where useful.
-   Add Lenis only if it improves the experience.
-   Add Swiper only where required.
-   Add hover and focus states.
-   Add reduced-motion behavior.
-   Test on mobile and lower-powered devices.

Deliverables:

-   Finished interactions.
-   Motion behavior notes.
-   Reduced-motion support.

Exit criteria:

-   All motion is functional, restrained, and does not compromise
    usability or performance.

## Phase 7 --- SEO, Performance, Accessibility, and Security

**Purpose:** Prepare the website for production quality.

Tasks:

-   Metadata and social tags.
-   Sitemap and robots.
-   Canonicals.
-   Structured data.
-   Image optimization.
-   Font optimization.
-   JavaScript / CSS review.
-   Core Web Vitals review.
-   Accessibility checks.
-   Form security and delivery testing.
-   Dependency and privacy review.

Deliverables:

-   Technical SEO implementation.
-   Performance report.
-   Accessibility review.
-   Security and privacy checklist.

Exit criteria:

-   No known critical launch-blocking issues remain.

## Phase 8 --- QA and Content Approval

**Purpose:** Test the entire website before publishing.

Tasks:

-   Cross-browser tests.
-   Responsive tests.
-   Functional tests.
-   Direct URL tests.
-   Link checks.
-   Content proofread.
-   Visual review.
-   Contact flow test.
-   Final stakeholder approval.

Deliverables:

-   QA checklist.
-   Defect log.
-   Final approved content.

Exit criteria:

-   All critical and high-priority issues are resolved.

## Phase 9 --- Deployment and Launch

**Purpose:** Publish the production website.

Tasks:

-   Select and configure host.
-   Configure domain and DNS.
-   Deploy production build.
-   Enable HTTPS.
-   Verify redirects.
-   Verify sitemap and robots.
-   Test contact flow on production.
-   Run production performance tests.
-   Connect Search Console if approved.
-   Monitor for launch issues.

Deliverables:

-   Live portfolio.
-   Production URL.
-   Deployment notes.
-   Launch verification checklist.

Exit criteria:

-   The production website is publicly accessible, functional, and
    verified.

## Phase 10 --- Post-Launch Improvements

**Purpose:** Maintain and improve the portfolio after launch.

Tasks:

-   Review analytics if enabled.
-   Monitor broken links and form delivery.
-   Update projects and experience.
-   Recheck performance periodically.
-   Update dependencies when appropriate.
-   Add new case studies only when supported by strong evidence.
-   Consider Arabic localization as a separate scope.

Deliverables:

-   Maintenance notes.
-   Improvement backlog.
-   Updated portfolio content.

------------------------------------------------------------------------

# 20. Work Management and Change Control

## 20.1 Single source of truth

This document is the master project brief. Update it when an approved
decision changes.

Keep separate supporting documents only when needed:

-   `CONTENT.md` --- final page copy and case study content.
-   `DESIGN-SYSTEM.md` --- design tokens and component rules.
-   `QA-CHECKLIST.md` --- testing and launch verification.
-   `CHANGELOG.md` --- significant project changes.

## 20.2 Task status

Use these statuses consistently:

-   `BACKLOG` --- not started.
-   `READY` --- requirements are clear and task can begin.
-   `IN PROGRESS` --- currently being implemented.
-   `REVIEW` --- awaiting review or testing.
-   `BLOCKED` --- cannot proceed due to missing information or
    dependency.
-   `DONE` --- meets acceptance criteria.

## 20.3 Definition of Done

A task is not complete merely because the code exists.

A task is `DONE` only when:

1.  It meets the agreed requirement.
2.  It works at relevant responsive sizes.
3.  It has been tested.
4.  It does not introduce console errors.
5.  It follows code and design conventions.
6.  It has no unresolved critical accessibility issue.
7.  Related documentation is updated where needed.
8.  Changes are committed to Git.

## 20.4 Change control

If a new idea appears during implementation:

1.  Record it in the backlog.
2.  Decide whether it is essential for launch.
3.  Estimate its design, development, and testing impact.
4.  Approve or defer it explicitly.
5.  Avoid silently expanding scope.

This prevents random design and development changes.

------------------------------------------------------------------------

# 21. Risks and Mitigation

  -----------------------------------------------------------------------
  Risk                    Impact                  Mitigation
  ----------------------- ----------------------- -----------------------
  Unverified project      Loss of credibility     Verify facts before
  details                                         publishing

  Too many animations     Performance and         Keep motion purposeful
                          usability issues        and limited

  Overengineering         Delayed launch and      Keep the stack
                          maintenance burden      lightweight

  Missing project assets  Weak case studies       Create asset checklist
                                                  early

  Inconsistent brand      Fragmented experience   Use design tokens and
  styles                                          reusable components

  Contact form not        Lost inquiries          Select and test a real
  connected                                       delivery solution

  Poor mobile experience  Lost visitors           Design and test mobile
                                                  intentionally

  Scope creep             Delayed launch          Use backlog and change
                                                  control

  Hosting or domain       Launch delay            Confirm provider and
  surprises                                       DNS requirements early

  Unsupported performance Credibility and trust   Publish only measured,
  claims                  issues                  documented results
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 22. Open Decisions --- Current Readiness

The following list reflects the final pre-implementation audit. Do not
reopen confirmed brand, bilingual route-prefix, homepage order, service,
portrait, process, or contact-destination decisions. Do not invent
answers for the remaining items.

| Decision | Current status | Required action |
| --- | --- | --- |
| Production asset/deployment scope | Unresolved; current build emits about 159 MB from `public/` | Preserve original assets while deciding which runtime assets belong in deployment output; do not delete or rename source files. |
| Localized Projects, Services, About, Contact, and case-study routes | Requires Ahmed's approval | Approve paired `/en/.../` and `/ar/.../` routes before navigation and internal links are built. |
| Contact form provider/account | Web3Forms preferred; no account configured | Create/authorize account, confirm delivery inbox, generate access key, select spam protection, and test an actual submission. |
| Form privacy and retention | Unresolved | Approve fields, privacy notice, retention/deletion approach, and provider/subprocessor handling before collecting inquiries. |
| Project destinations and Logisty attribution | Homepage order/role confirmed; URLs need verification | Verify public links and align project records/index links. The confirmed homepage attribution is independent end-to-end work by Ahmed; no measured outcome is approved. |
| Production domain and hosting | Open | Confirm domain/hosting and configure the canonical production origin before SEO metadata/sitemap setup. |
| WOFF2 for Manrope/Noto Sans Arabic | No available converter; variable TTF fallback accepted | Keep selected licensed TTF assets; revisit conversion only if an already available, validated tool is identified. |
| CV download | Open, outside approved homepage content | Decide separately whether a CV should be published. |
| Numerical experience/performance claims | Not approved without evidence | Keep 250+, 30%, eight articles/day, PageSpeed scores, and other outcome figures out of public copy until evidence is dated, attributable, and approved. |
| Analytics/tracking | Not approved | Do not add by default. Any future proposal needs purpose and privacy treatment. |
| Testimonials/client logos | Not approved | Use only genuine, authorized material. |

------------------------------------------------------------------------

# 23. Existing Known Professional Links

Use these as the currently known profile links, and verify them before
launch.

-   Existing WordPress portfolio:
    https://live-ahmed-tech-eg.pantheonsite.io/
-   LinkedIn: https://www.linkedin.com/in/ahmed-maher7/
-   GitHub: https://github.com/ahmedmaher7795/

The new site must not be published with temporary, broken, or unverified
project URLs.

------------------------------------------------------------------------

# 24. Immediate Next Actions

The project and assets have been audited and the Astro foundation already
exists. Proceed in this order:

1. Review `AHMED-TECH-EG-Pre-Implementation-Audit.md` and approve its
   implementation/release gates.
2. Confirm the localized routes for Projects, Services, About, Contact,
   and case studies; define language-switch behavior for pages without a
   translated counterpart.
3. Verify external project links and reconcile project index filenames.
   Apply Ahmed's confirmed Logisty role to the case-study source before
   publishing that page.
4. Set up the preferred form provider, recipient, access key, spam
   protection, privacy notice, and retention handling; test end-to-end
   delivery before making the form available.
5. Implement the approved bilingual homepage in the existing Astro
   project, starting with shared layout and semantic header/footer, then
   Hero and Selected Work, Services, Process, About, and Contact CTA.
6. Load the selected local fonts and preserve the licenses; use the
   verified portrait, logo variants, and optimized project images.
7. Add route-specific metadata, canonical/hreflang, sitemap/robots, and
   social metadata once the domain and real route map are known.
8. Validate the rendered design against both approved references and
   perform responsive, keyboard, RTL, reduced-motion, accessibility,
   performance, link, and form-delivery checks before launch.

Do not publish until the form privacy/delivery path and all visitor-facing
routes/links work as approved.

------------------------------------------------------------------------

# 25. Final Project Rule

The project must be built in a controlled sequence:

**Strategy → Content & Assets → Information Architecture → Wireframes →
Visual Design → Code Foundation → Development → Interactions → SEO &
Performance → QA → Deployment → Post-launch Maintenance**

No random coding, no unapproved visual changes, no invented claims, and
no unnecessary dependencies.

The objective is not simply to launch a beautiful portfolio. The
objective is to launch a credible, fast, accessible, maintainable
professional website that demonstrates Ahmed's real capabilities and
helps convert visitors into meaningful opportunities.

------------------------------------------------------------------------

# 26. About Page Visual Upgrade — Implementation Record

**Status:** Implementation built; browser visual and responsive review is
pending. Do not treat the About page as fully QA-approved until that
review is completed.

The About page now presents its existing approved information through a
more visual editorial sequence:

1. Professional introduction with a larger portrait, layered frame, and
   restrained professional labels.
2. Oversized manifesto with selective electric-blue emphasis.
3. Three-stage professional journey with a timeline spine and optional
   active-step progress highlight.
4. Four working principles in an asymmetric Bento layout with distinct
   lightweight inline illustrations.
5. Expertise grouped into Primary Platforms, Supporting Platforms,
   Technical Skills, and Complementary Skills. Webflow and Squarespace
   remain identified as junior-level capabilities.
6. Selected Work mosaic with the existing Logisty, SmileCare, and Yara
   Refaat project records and localized case-study destinations.
7. Closing contact call to action linking to the localized Contact page.

The portrait reused is
`public/images/optimized/profile/ahmed-about-portrait.webp`. The project
cards reuse their existing optimized screenshots: Logisty
`public/images/optimized/projects/Logisty/hero-sec-card.webp`, SmileCare
`public/images/optimized/projects/SmileCare Dental Clinic/homepage-desktop-card.webp`,
and Yara Refaat
`public/images/optimized/projects/Yara Refaat SEO Portfolio/hero-sec-card.webp`.
Technology marks continue to use the existing local assets through
`TechnologyMark.astro`; no new image assets or dependencies were added.

Motion reuses the site's shared reveal behavior for section entrances,
with restrained stagger, card hover/focus feedback, and a small
About-only IntersectionObserver for journey highlighting. The timeline
is static when reduced motion is preferred, and the page content remains
available without JavaScript. English and Arabic are generated at
`/en/about/` and `/ar/about/`, respectively.

Files changed for this refinement:

- `src/pages/[locale]/about/index.astro`
- `src/styles/about-page.css`
- `src/scripts/about-interactions.ts` (new)
- `Web Development Technologies/AHMED-TECH-EG-Portfolio-Master-Plan.md`

Validation completed:

- `npm run build` passed and generated 36 static pages, including both
  localized About routes.
- Static output checks found LTR on `/en/about/`, RTL on `/ar/about/`,
  no missing local image files, all three selected case-study routes,
  and the localized Contact route.
- Browser inspection could not be completed: the available browser
  rejected the localhost page observation under its URL security policy.
  Therefore the requested 320px, 375px, 390px, 768px, 1024px, 1280px,
  and 1440px visual checks, console review, timeline interaction check,
  and reduced-motion emulation remain pending. No visual success is
  claimed for those widths.

The broader launch blockers recorded in Section 22 remain open, including
production domain/hosting, contact form delivery and privacy handling,
final route/link verification, and production asset selection. Complete
the About page browser review before marking this refinement QA-approved.

## 26.1 Final Premium Experience Upgrade — Implementation Update

The About page received a coordinated interactive refinement within the
same approved scope. The English Hero headline is staged across four
line-reveal units; the Arabic headline uses three natural RTL lines. The
existing wording is preserved. Selected words receive restrained blue
emphasis. Hero eyebrow, profile label, supporting copy, identity, profile
links, and portrait use the shared reveal sequence. A frame-only light
sweep runs with the portrait entrance.

On fine-pointer desktop devices, pointer movement gently shifts the Hero
lighting and the portrait's layered frame surfaces. The portrait itself
remains stable. Four linked capability labels around the portrait lead to
the related skills groups. The labels float slowly, pause while hovered
or focused, and are reduced to two static labels on mobile. No canvas,
new image, or continuous JavaScript animation loop was added.

The journey timeline now fills its progress spine from scroll position
while near the viewport and highlights the active stage. Its Intersection
Observers, scroll listener, and pending animation frame are cleaned up
when motion is reduced or the page is left. The four approved Bento
principles remain unchanged. The skills area gives WordPress and Duda
prominence, retains Webflow and Squarespace as junior-level platforms,
and separates technical from complementary skills. The project mosaic
continues to use the three real project records, screenshots, and
localized case-study routes. The English closing headline uses the
approved sentence casing: “Good Work Starts With Understanding the Goal.”

Reduced-motion styles disable the line and frame animations, floating
labels, pointer response, hover movement, and scroll progress effect.
Content remains visible without JavaScript. The reduced-motion behavior
is implemented but still requires browser testing.

Latest validation:

- `npm run build` passed; Astro generated 36 static pages, including
  `/en/about/` and `/ar/about/`.
- Static checks passed for both routes: expected LTR/RTL document
  direction, all 13 local image/icon references resolve, all three selected
  project case-study routes exist, localized Contact destinations exist,
  expected skill groups/anchors render, and emitted module scripts exist.
- The browser URL security policy still blocks local page observation.
  Hero motion, hover/focus behavior, timeline progression, reduced-motion
  emulation, console output, and the seven requested viewport widths have
  not been visually or interactively verified. Keep the status from
  Section 26 as **browser review pending**.

Hand-edited source and documentation were limited to the About page
markup, About-specific stylesheet, About-only interaction script, and
this Master Plan. The build also regenerated `dist/` and Astro metadata
under `.astro/`, including `content.d.ts`, `types.d.ts`, and
`collections/projects.schema.json`. No shared components, tokens, global
styles, project records, source image assets, or dependencies were
changed. Production launch blockers in Section 22 remain unchanged.

## 27. Pre-Launch Technical Completion — 2026-12-19

### Contact form

The existing `ContactForm.astro` uses Web3Forms and already includes required name, email, and message fields with length limits, native validity reporting, localized pending/loading/success/error messages, a hidden honeypot, and an hCaptcha check when a key is configured. The form reads `PUBLIC_WEB3FORMS_ACCESS_KEY`. No value is configured in this workspace, so both localized forms render with submission disabled and explain that form delivery is unavailable. No credential was added and no request was sent.

Before activation, configure the Web3Forms **public access key intended for browser use** in the deployment environment as `PUBLIC_WEB3FORMS_ACCESS_KEY`. Do not provide an account password or private server credential. Confirm the recipient in the Web3Forms account, review its privacy/data-handling terms, prepare and publish an appropriate website privacy notice, then perform a real test submission and confirm receipt in the intended inbox. Delivery is not yet verified; the hCaptcha/provider path has only been inspected in code.

### SEO and technical configuration

`SiteLayout.astro` now emits page title and description, robots directives, Open Graph site name/title/description/locale and a canonical URL when the production origin is valid, plus Twitter title/description and an image card when an absolute social image URL is available. Canonical, `en`/`ar` hreflang, and `x-default` links remain conditional on `site.url`. `site.url` accepts only a valid HTTPS origin and ignores localhost, malformed URLs, and credentialed URLs. The English default is the appropriate `x-default` target because Astro uses prefixed English and Arabic routes and English is the default locale.

The production origin is not configured in this workspace. Set `PUBLIC_SITE_URL` to the confirmed HTTPS origin at build/deployment time, for example `https://<confirmed-production-domain>` after replacing the placeholder with the actual domain. Until then, canonical, hreflang, `x-default`, `og:url`, and absolute social-image metadata are deliberately omitted; the build emits no localhost SEO URLs. Until a valid HTTPS origin is configured, pages explicitly use `noindex, nofollow` so preview builds are not presented as launch-ready search results. After configuration they use `index, follow` with large image previews. `public/robots.txt` allows crawling so search engines can read those page-level directives. There is no XML sitemap output yet: it must be generated with absolute URLs after the real domain is confirmed. No sitemap dependency was added.

Localized page titles/descriptions are present across the generated pages. Internal localized links and image/script references passed static path resolution, and all rendered images include an `alt` attribute. Structured data was not added because the review did not establish any need for extra claims or entity data. Trailing-slash routing remains configured in Astro; the root site route is not redirected or treated as the production canonical.

### QA and production-readiness review

- `npm run build` passed on 2026-12-19 and generated 36 static HTML routes: localized Home, Projects directory, all 13 project case studies, Services, About, and Contact for both `en` and `ar`.
- Static output checks passed for localized `lang`/`dir`, title and description, robots and Twitter metadata, local `href`/`src` resolution, image alt attributes, same-page fragment targets, and exactly 13 project links in each Projects directory. The Contact pages render without an access key and keep the submit button disabled. No localhost URL was found in generated HTML.
- Browser inspection was unavailable because the local browser observation was rejected by its URL security policy. The requested viewport sizes, layout/overflow, touch behavior, keyboard interactions, reduced-motion behavior, JavaScript console, and visual loading checks therefore remain unverified. Static checks are not a substitute for that review.
- Optimized project/profile WebP files referenced by the pages resolve. The largest optimized project image inspected is about 0.41 MB. The Projects Hero uses its approved 0.12 MB JPEG. Inter is self-hosted as a 344 KB WOFF2; Manrope (161 KB TTF) and Noto Sans Arabic (823 KB TTF) have no WOFF2 variant in the selected files and are preloaded only for their applicable locale. Their existing OFL/license notices remain alongside the fonts.
- Project directory cards reserve their image shape through CSS aspect ratios. Some project/gallery images and decorative technology icons have no explicit HTML `width`/`height`; galleries rely on intrinsic image dimensions. This is a remaining layout-shift/performance review item. The social sharing PNG is about 1.09 MB and is only emitted as an absolute card image after the domain is configured; consider preparing a suitably sized share image before launch.
- No browser-based performance, accessibility, or interaction score was measured. The static build and source inspection found no reason to claim otherwise.

### Remaining launch blockers and owner actions

1. Confirm production domain and hosting, then set `PUBLIC_SITE_URL` to its HTTPS origin. Rebuild and verify absolute canonical/hreflang/OG metadata.
2. Generate and validate an XML sitemap with that confirmed origin; publish its URL in `robots.txt` after it exists.
3. Configure the intended Web3Forms public access key and recipient, review privacy handling, and confirm a real delivered test inquiry.
4. Complete visual and interactive browser QA for English and Arabic pages, including 320, 375, 390, 768, 1024, 1280, and 1440px widths, keyboard and reduced-motion behavior, console errors, and responsive overflow.
5. Review gallery image intrinsic sizing and the social-sharing image before release. Confirm outstanding project links and attribution under the existing project launch checklist.

### Files changed in this completion pass

- `src/data/site.ts` — accept only a valid HTTPS production origin and reject localhost or malformed configuration.
- `src/layouts/SiteLayout.astro` — add robots, Open Graph site/URL, and Twitter metadata while keeping absolute metadata conditional on the real origin.
- `public/robots.txt` — allow crawling without publishing an unconfirmed sitemap URL.
- `Web Development Technologies/AHMED-TECH-EG-Portfolio-Master-Plan.md` — record this audit, checks, and remaining launch blockers.

The project is **not yet ready for deployment** while the production origin, sitemap, verified form delivery/privacy setup, and browser QA remain open.

## 28. Bilingual Privacy Notice — 2026-12-19

This section supersedes the earlier Section 27 contact-form status: the
previous review built with no access key, while the current local environment
now contains a configured key in ignored `.env.local`.

### Implementation

Added localized, static Privacy Notice pages at `/en/privacy/` and `/ar/privacy/`. Both use `SiteLayout.astro`, the shared header and footer, localized English LTR / Arabic RTL document attributes, unique localized title and description, and the existing conditional canonical/hreflang/robots behavior. Content is presented as a focused editorial document using the existing dark palette, type, container, spacing, and border tokens. The notice is informational and makes no claim of legal advice or statutory certification.

The shared Contact Form now includes a keyboard-accessible localized link to the corresponding Privacy Notice immediately above the submit button. The footer includes the corresponding localized Privacy Notice link. The form validation, Web3Forms request code, CAPTCHA token check, submit behavior, and status messages were not changed.

### Contact data and processing audit

The form asks for name (required, 2–120 characters), email address (required, maximum 254 characters), and a project message (required, 20–5,000 characters). It also contains a hidden honeypot checkbox. When its access key is configured, the website code renders an hCaptcha element and requires an hCaptcha response before posting the form as JSON to the Web3Forms endpoint. Validation uses browser `reportValidity()` with localized loading, success, CAPTCHA, and error feedback. The submit control is disabled if the key is absent.

Owner-confirmed Web3Forms settings recorded for this form are: form name “AHMED.TECH.EG - Portfolio Contact Form”; recipient is the existing configured portfolio email; Advanced Spam Filter enabled at Basic level; CAPTCHA Protection set to None in the dashboard; visitor IP inclusion in notification emails disabled; three-month retention for new submissions; and Auto Responder disabled. Ahmed reports successful local delivery tests in both English and Arabic. This task did not repeat those submissions. Production email delivery remains untested until Cloudflare deployment and a real production test.

There is a CAPTCHA configuration mismatch: website source conditionally renders an hCaptcha widget and requires a response token, while the reported dashboard setting says CAPTCHA Protection is None. The privacy notice discloses the mismatch. Confirm the intended behavior and provider configuration before production activation. The disabled visitor-IP email option does not establish whether Web3Forms processes technical request data for service/security purposes; the notice directs visitors to the provider's applicable policies.

A source scan found no analytics or advertising tracking tags and no cookie-storage APIs in the current site source. This does not verify browser behavior of third-party scripts or Cloudflare hosting/CDN settings. Web3Forms client resources and verification resources may load when the form is active; their cookie/technical-data behavior was not independently verified. Confirm actual tracking, cookie, and request-log behavior after deployment before making a stronger statement.

### Privacy notice scope

The English and Arabic notices describe the submitted fields, purposes, Web3Forms processing, current spam-filter settings, the CAPTCHA mismatch, three-month provider retention setting, separately retained email copies, non-sale of personal information, provider/legal disclosures, reasonable but non-absolute safeguards, and email requests for access/correction/deletion subject to applicable requirements and provider limitations. They include the existing portfolio email for privacy questions and the effective date of 19 December 2026. They avoid unsupported legal-compliance claims, analytics/cookie guarantees, and promises of deletion or security.

### Credential and validation notes

The access-key value was not printed, copied into documentation, or changed. `.env.local` is ignored by the existing `.gitignore`. This workspace has no `.git` metadata, so whether a tracked index contains the key could not be independently inspected. The production build for this task was run with the access-key environment variable blank to prevent the local value from being copied into generated `dist/` files. The current browser-based Web3Forms design uses a `PUBLIC_` setting; a normal build with that setting populated can place its public client access token in client output. Do not treat that provider token as a private server credential. If policy requires that no token be present in public output, the form will need a server-side Cloudflare proxy before launch; that architecture change is outside this privacy-page task.

`npm run build` generated both Privacy Notice routes and all existing localized pages. Static checks covered route output, language/direction, unique metadata, localized footer/contact links, local paths/assets, and absence of the configured token from the generated output. Browser visual review was not performed, and production delivery was not tested.

### Files created or modified

- `src/pages/[locale]/privacy/index.astro` — new bilingual Privacy Notice route and page styles.
- `src/components/contact/ContactForm.astro` — add localized Privacy Notice link only; form logic is unchanged.
- `src/components/layout/SiteFooter.astro` — add localized footer link.
- `Web Development Technologies/AHMED-TECH-EG-Portfolio-Master-Plan.md` — update document version/date and record the Privacy Notice, contact audit, owner-confirmed provider settings, tests, and remaining questions.

The public access key, `.env.local`, other environment files, homepage, About, Services, Projects, case studies, tokens, and assets were not modified.

## 29. Final Pre-GitHub Verification — 2026-12-19

This record corrects the document version to 1.4, following the last confirmed version 1.3. Existing sections and implementation history, including the Bilingual Privacy Notice record above, are preserved. The privacy notice is implemented at `/en/privacy/` and `/ar/privacy/`. Ahmed has confirmed successful local English and Arabic email delivery tests; production email delivery has not been tested.

The final production build generated 38 pages, including both localized Privacy Notice routes. The project remains blocked from launch pending confirmation of the production domain and hosting, production origin configuration, sitemap generation and validation, Web3Forms production setup and delivery verification, resolution of the CAPTCHA dashboard mismatch, and browser visual/interaction QA. Project links and attribution, gallery image sizing, social-sharing image, and provider/hosting privacy behavior also remain subject to the checks recorded above.

The Contact Form renders an hCaptcha widget and requires a client-side response token. The reported Web3Forms dashboard setting is CAPTCHA Protection: None, so hCaptcha server-side enforcement is not confirmed. Before accepting live submissions, enable hCaptcha for this form in the Web3Forms dashboard and save the setting. This project record does not claim production CAPTCHA verification or email delivery.
