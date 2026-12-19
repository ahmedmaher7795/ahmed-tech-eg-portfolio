# AHMED.TECH.EG — Homepage Final Specification

**Status:** Strategic and content specification for review before homepage implementation.  
**Scope:** English (`/en/`) and Arabic (`/ar/`) homepage, responsive desktop and mobile.  
**Primary brand line:** Websites That Drive Growth. / مواقع تصنع نمو أعمالك.

This specification uses the current Master Plan, Brand Identity, approved Services Content, capabilities source, project records, approved homepage SVGs, current Astro foundation, and optimized image files. It resolves homepage content and structure while leaving missing facts and implementation details explicitly open.

## 1. Executive Summary

The homepage should introduce Ahmed Maher as a business-aware web specialist, then establish credibility through three carefully labeled project examples, explain the four core services, show a concise working approach, and end with the approved contact path. The recommended section order is:

1. Header and navigation
2. Hero
3. Selected Work
4. Services
5. Process
6. About
7. Contact CTA
8. Footer

Do not add a numerical trust-stat strip. The design references show “2.5+ Years,” “15+ Full Website Projects,” and “250+ Websites Managed”; no matching verified evidence was found for those public claims. The Portfolio Master Plan and Services Content also prohibit publishing the 250+ figure and other unverified metrics.

Preserve the approved dark editorial composition and navy, electric blue, and restrained orange palette. Improve its content hierarchy: use the official slogan verbatim, make WhatsApp the hero's primary action, give the Projects action a secondary style, make blue the functional accent, keep orange to small decorative details, remove unsupported platform-logo strips, and label both demos clearly.

## 2. Final Homepage Structure and Copy

### 2.1 Header / Navigation

**Purpose:** Identify the site, expose the main routes, and make language selection easy.

**Navigation copy**

| English | Arabic | Destination |
| --- | --- | --- |
| Home | الرئيسية | Localized homepage |
| Projects | المشاريع | Localized Projects page or homepage project section, pending final sitemap behavior |
| Services | الخدمات | Localized Services page or homepage section |
| About | نبذة عني | Localized About page or homepage section |
| Contact | التواصل | Localized Contact Page |
| EN / AR | العربية / English | Switch to equivalent localized route where available |

The complete existing logo collection was inspected. The images are square artwork on opaque dark backgrounds; the Primary Logo variant contains the symbol and “Ahmed Maher” in a stacked composition, while the Icon Only variant contains the symbol without a wordmark. For the header, use the existing Icon Only artwork with the live text wordmark “AHMED.TECH.EG”; do not crop or modify an original logo to create a new lockup. Match its dark image background to the surrounding surface as closely as practical.

**Layout:** Desktop uses a restrained horizontal header with wordmark, route links, language switch, and a Contact link. On mobile, retain wordmark, language control, and an accessible menu button; put navigation links in a disclosure panel. Keep the header visually quiet and avoid a permanently fixed overlay unless scrolling tests show a clear benefit.

**Interaction and accessibility:** Use a real navigation landmark, descriptive links, a button for menu toggle, an exposed expanded/collapsed state, keyboard operation, visible focus, Escape-to-close, and a focus order that follows the visual order. The active route should be programmatically identifiable.

### 2.2 Hero

**Purpose:** Communicate the brand promise and primary inquiry action immediately.

**Final copy**

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow (optional) | AHMED.TECH.EG | AHMED.TECH.EG |
| H1 / official slogan | Websites That Drive Growth. | مواقع تصنع نمو أعمالك. |
| Supporting copy | Building websites that help businesses grow through thoughtful design, performance, and user-focused experiences. | أبني مواقع تساعد الأعمال على النمو من خلال تصميم مدروس، وأداء فعّال، وتجارب تركّز على المستخدم. |
| Primary CTA | Discuss Your Project | ناقش مشروعك |
| Primary destination | WhatsApp Business, via the one centralized project setting | واتساب للأعمال، من خلال إعداد المشروع المركزي الوحيد |
| Secondary CTA | Explore Selected Work | استعرض المشاريع المختارة |
| Secondary destination | Selected Work section on this homepage; use the Projects page only if that is the approved final link behavior | قسم المشاريع المختارة في الصفحة الرئيسية؛ وتُستخدم صفحة المشاريع إذا اعتُمد هذا السلوك النهائي |

The Arabic supporting sentence is a natural Modern Standard Arabic rendering of the supplied supporting statement. Keep the official slogan unchanged. The approved availability line may appear as a small, restrained status label: **Available for New Projects / متاح لاستقبال مشاريع جديدة**. Do not add a response-time promise, experience duration, project count, client count, or results without evidence.

**Layout:** Preserve the reference's strong type-led hero and split desktop composition. Place copy and CTAs in the first reading column, with the portrait as supporting imagery rather than a competing focal point. Use electric blue on the key phrase or CTA; orange may appear as a small highlight only. Do not place multiple metrics or an oversized technology logo row in the hero.

**Approved image:** `public/images/optimized/profile/Ahmed Tech Portfolio Portrait.webp` (1119 × 1285 WebP, 63,074 bytes, RGB/no alpha). It includes the words “WEB DEVELOPER” as part of the artwork. Do not overlay duplicate text. Preserve the image's original proportions and all important portrait/artwork content; do not crop it to a face-only or narrow desktop shape. Keep the embedded text readable at desktop and mobile sizes by providing enough image width, reserving clear space around the upper-left artwork, and stacking the portrait below the hero copy when needed. Do not place controls, badges, or other text over the embedded artwork.

**Responsive behavior:** At desktop widths, keep copy and portrait side by side and display the full portrait artwork at a size that keeps “WEB DEVELOPER” legible. On narrow screens, stack the copy and actions before a full-width portrait; preserve the 1119:1285 ratio, avoid cropping the artwork, and ensure its embedded text remains legible. Do not scale the full desktop composition into a phone viewport.

**Availability label:** Place “Available for New Projects / متاح لاستقبال مشاريع جديدة” near the hero eyebrow or name as a compact, static pill. Use a subtle electric-blue border or dot, readable text, and no pulse or orange-filled treatment. Do not add a response-time promise.

**Motion:** The existing logo intro may play once on the first visit only. Keep homepage content rendered and accessible immediately; the intro must not gate, obscure, or delay interaction with the hero. Do not replay the full 2.5-second video on each route or language navigation. Page transitions may use an initial 300–500 ms duration target, subject to performance and usability validation. Respect `prefers-reduced-motion` by skipping the intro and disabling or reducing transitions. Do not use a background video or parallax.

### 2.3 Selected Work

**Purpose:** Provide concrete evidence of the work and clarify the difference between demos and client work.

**Final copy**

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | Selected Work | مشاريع مختارة |
| Heading | Selected projects, clearly presented. | مشاريع مختارة، مع توضيح طبيعة كل مشروع. |
| Introduction | A selection of website projects, including independent demos and client work. | مجموعة مختارة من مشاريع المواقع، تشمل نماذج تجريبية وأعمالًا لعملاء. |
| Section CTA | View All Projects | استعرض جميع المشاريع |

Keep the approved display order: Dubai Property Advisor, SmileCare, Logisty. Show the project type prominently enough that a quick scan does not mistake a fictional demo for a live business deployment.

#### Project Card 1 — Dubai Property Advisor

- **Type label:** Independent demo / تجربة مستقلة.
- **Title:** Dubai Property Advisor / مستشار عقارات دبي.
- **English description:** A conversational property-discovery demo built around six fictional Dubai listings and a fixed sample catalog.
- **Arabic description:** تجربة تجريبية لاستكشاف العقارات من خلال مستشار محادثة وستة عقارات خيالية ضمن بيانات ثابتة.
- **CTA:** View Case Study / اطّلع على دراسة الحالة.
- **Destination:** Localized case study route, proposed as `/en/projects/dubai-property-advisor/` and `/ar/projects/dubai-property-advisor/`, pending sitemap approval. An external demo link may be offered only after checking the published build and making its demo status explicit.
- **Recommended card image:** `public/images/optimized/projects/Dubai Property Advisor/hero-sec-card.webp` (1119 × 603 WebP). It is a landscape card asset and matches the demo's visual identity. Do not describe the catalog as live listings, current availability, market inventory, or a real brokerage service. Do not imply requests are delivered or bookings are made.

#### Project Card 2 — SmileCare Dental Clinic

- **Type label:** Fictional WordPress theme demo / نموذج تجريبي لقالب ووردبريس.
- **Title:** SmileCare Dental Clinic / عيادة سمايل كير لطب الأسنان.
- **English description:** A fictional clinic website theme demo with a custom-coded WordPress experience, a sample appointment-request workflow, and a local rule-based assistant.
- **Arabic description:** نموذج تجريبي لقالب موقع عيادة خيالية على ووردبريس، يتضمن تجربة مخصصة وبرنامجًا تجريبيًا لطلبات المواعيد ومساعدًا محليًا قائمًا على قواعد ثابتة.
- **CTA:** View Case Study / اطّلع على دراسة الحالة.
- **Destination:** Localized case study route, proposed as `/en/projects/smilecare/` and `/ar/projects/smilecare/`, pending sitemap approval. A repository link can be added after its public status and intended visitor experience are reviewed.
- **Recommended card image:** `public/images/optimized/projects/SmileCare Dental Clinic/homepage-desktop-card.webp` (1200 × 652 WebP). The detailed `homepage-desktop.webp` can be used inside a case study, not as the smaller card source.
- **Disclosure:** The clinic, people, reviews, ratings, and contact data are fictional. The request workflow is a demo and does not book appointments or send email/SMS. The assistant is not an AI model and does not provide clinical advice.

#### Project Card 3 — Logisty

- **Type label:** Client website / موقع لعميل.
- **Title:** Logisty — Logistics & Customs / لوچيستي — الخدمات اللوجستية والتخليص الجمركي.
- **English description:** A 12-page Arabic-English WordPress website for a logistics and customs company, with responsive service pages and structured business content.
- **Arabic description:** موقع ووردبريس من ١٢ صفحة بالعربية والإنجليزية لشركة لوجستية، يضم صفحات خدمات متجاوبة ومحتوى منظمًا للأعمال.
- **CTA:** View Case Study / اطّلع على دراسة الحالة.
- **Destination:** Existing case-study route is documented as `https://live-ahmed-tech-eg.pantheonsite.io/logisty-case-study/`; for the new site, use a localized route such as `/en/projects/logisty/` and `/ar/projects/logisty/` after confirming the final sitemap. The source record mentions `https://logisty.net/` as a known live site from context but says it is not stated in the case-study page; do not use it as a destination until verified.
- **Recommended card image:** `public/images/optimized/projects/Logisty/hero-sec-card.webp` (1200 × 707 WebP). Other Logisty screenshots belong in the case study.
- **Attribution:** The record describes the website as built from scratch and bilingual, but confirm the precise role wording and responsibility split before any first-person sole-author claim. Do not imply agency contribution for Logisty unless verified; the six documented Duda projects, by contrast, are explicitly agency contributions.

**Consistent card composition:** Use one image, a visible demo/client type badge, title, short description, and one text/button link. Keep image ratios visually consistent with `object-fit: cover` only when it does not cut off meaningful content; the approved card images are already landscape crops. Use image alt text that describes the visual rather than repeating all card copy. Make the card link target and keyboard focus clear.

**Responsive behavior:** Desktop: one larger lead card for Dubai beside two equal stacked cards for SmileCare and Logisty, echoing the approved reference. Mobile: three full-width cards in the same order, each with a readable image area and information below or over a contrast-protected image. Keep the type label and demo status visible without hover.

### 2.4 Services

**Purpose:** Make the core offer easy to understand and separate primary services from additional support.

**Final section copy**

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | Services | الخدمات |
| Heading | Build, improve, and maintain your website. | أنشئ موقعك وطوّره وحافظ على كفاءته. |
| Introduction | Website development, improvement, and ongoing support shaped around your business goals. | تطوير المواقع وتحسينها ودعمها المستمر بما يتوافق مع أهداف أعمالك. |

Present the four core services first with stronger visual hierarchy. Put **Additional Support / خدمات مساندة** in a separate, quieter block beneath them. Use the following approved service copy as the starting point without adding results, guarantees, or capabilities:

#### Core services

1. **Website Design & Development / تصميم المواقع وتطويرها**  
   EN: Build business websites with WordPress, custom themes and features, Elementor, or Duda. Includes responsive redesigns, Figma/PSD implementation, and Arabic-English RTL websites.  
   AR: إنشاء مواقع الأعمال باستخدام ووردبريس والقوالب والخصائص المخصصة وElementor أو Duda. ويشمل ذلك إعادة التصميم المتجاوبة، وتحويل تصاميم Figma وPSD إلى مواقع، ودعم العربية والإنجليزية باتجاه RTL.
2. **Landing Pages & Conversion Funnels / صفحات الهبوط ومسارات التحويل**  
   EN: Create focused landing pages and multi-step funnels that organize the message and guide visitors toward a clear next step.  
   AR: إنشاء صفحات هبوط ومسارات متعددة الخطوات تنظّم الرسالة وتوجّه الزائر نحو الخطوة التالية بوضوح.
3. **Website Management & Performance / إدارة المواقع وتحسين أدائها**  
   EN: Maintain and improve existing websites through content and security updates, troubleshooting, plugin management, and performance analysis.  
   AR: صيانة المواقع القائمة وتحسينها من خلال تحديث المحتوى والأمان، ومعالجة المشكلات، وإدارة الإضافات، وتحليل الأداء.
4. **SEO & Content / تحسين محركات البحث والمحتوى**  
   EN: Support search visibility with technical and on-page SEO, keyword research, structured content, and ongoing publishing.  
   AR: دعم الظهور في محركات البحث من خلال SEO التقني وداخل الموقع، وبحث الكلمات المفتاحية، وتنظيم المحتوى ونشره.

#### Additional Support / خدمات مساندة

- **Hosting, Domains & Migration / الاستضافة والنطاقات ونقل المواقع**  
  EN: Handle hosting setup, domain and DNS/SSL configuration, backups, recovery, and website transfers.  
  AR: إعداد الاستضافة والنطاقات وDNS وSSL، والنسخ الاحتياطي والاستعادة ونقل المواقع.
- **Website Audits & Consultation / مراجعة المواقع والاستشارات**  
  EN: Review UX/UI, content, and SEO, then provide prioritized recommendations. Assess and fix issues in AI-generated websites.  
  AR: مراجعة تجربة المستخدم والواجهات والمحتوى وSEO، ثم تقديم توصيات مرتبة حسب الأولوية. وتشمل أيضًا مراجعة المواقع المنشأة بالذكاء الاصطناعي ومعالجة مشكلاتها.
- **Visual Design & Brand Support / التصميم المرئي ودعم العلامة التجارية**  
  EN: Create visual identities, logos, marketing materials, website layouts, social media assets, and video edits.  
  AR: تصميم الهويات البصرية والشعارات والمواد التسويقية وتخطيطات المواقع ومواد التواصل الاجتماعي ومونتاج الفيديو.
- **Automation & AI Workflows / الأتمتة ومسارات العمل بالذكاء الاصطناعي**  
  EN: Connect everyday tools through automations and create AI-assisted workflows for repeatable tasks.  
  AR: ربط الأدوات اليومية من خلال الأتمتة وإنشاء مسارات عمل مدعومة بالذكاء الاصطناعي للمهام المتكررة.

**CTA:** Discuss Your Project / ناقش مشروعك → WhatsApp Business using the centralized setting.

**Visual treatment:** Show four core services in an ordered two-by-two grid at desktop, with a clear, separate Additional Support list or compact cards. At mobile, use a single column or a compact, readable list. Do not use the old SVG's “More Than Just Web Design” copy as the main heading: it is generic and does not use the approved positioning. Do not give Webflow or Squarespace the visual prominence of core platforms; both are junior-level capabilities and should remain in supporting details only. Use restrained icons only if they clarify the service, not as decorative color blocks.

### 2.5 Process

**Purpose:** Explain the approved client workflow from understanding the brief through website handover.

**Approved copy**

| English | Arabic |
| --- | --- |
| Eyebrow: How I Work | أسلوبي في العمل |
| Heading: A clear path from the brief to handover. | خطوات واضحة من فهم المشروع إلى تسليم الموقع. |
| Step 1 title: Understand the Brief | فهم متطلبات المشروع |
| Step 1 description: Understand the client's business, requirements, and website goals. | فهم طبيعة عمل العميل ومتطلباته وأهداف الموقع. |
| Step 2 title: Agree on Structure & Scope | الاتفاق على الهيكل ونطاق العمل |
| Step 2 description: Define the required pages, features, design direction, and project scope. | تحديد الصفحات والخصائص المطلوبة والتوجه التصميمي ونطاق المشروع. |
| Step 3 title: Build & Review | التنفيذ والمراجعة |
| Step 3 description: Develop the website and review progress against the agreed requirements. | تطوير الموقع ومراجعة تقدمه وفق المتطلبات المتفق عليها. |
| Step 4 title: Refine & Handover | التحسين والتسليم |
| Step 4 description: Complete agreed revisions, perform final checks, and prepare the website for handover. | تنفيذ التعديلات المتفق عليها، وإجراء الفحوصات النهائية، وتجهيز الموقع للتسليم. |

These four steps are approved for public presentation. Keep descriptions faithful to the agreed scope; do not imply a specific performance result or unlisted service.

**Layout and motion:** Use a simple numbered sequence, horizontal on wide screens and vertical on mobile. Static step markers are sufficient; do not animate a progress rail or imply that the process runs automatically. Do not use an orange rocket or decorative motion icons from the SVG.

### 2.6 About

**Purpose:** Put a person and credible professional scope behind the work without relying on unsupported numbers.

**Final copy**

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | About | نبذة عني |
| Heading | A web specialist with a business-focused approach. | متخصص في المواقع ونهج يراعي أهداف الأعمال. |
| Body | I’m Ahmed Maher. I work across website development, ongoing site management, performance review, and SEO. My documented work includes custom-coded WordPress projects, bilingual business websites, and contributions to client websites delivered with a U.S.-based agency. | أنا أحمد ماهر. أعمل في تطوير المواقع وإدارتها وتحليل أدائها وتحسين ظهورها في محركات البحث. تشمل أعمالي الموثقة مشاريع ووردبريس مخصصة، ومواقع أعمال ثنائية اللغة، ومساهمات في مواقع لعملاء نُفذت ضمن عمل مع وكالة أمريكية. |
| CTA | More About Me | المزيد عني |

**CTA destination:** Localized About page if it is part of the final sitemap; otherwise remove the CTA rather than link it to a placeholder.

**Image:** The approved portrait is `public/images/optimized/profile/Ahmed Tech Portfolio Portrait.webp`. If reused in About, do not overlay duplicate “WEB DEVELOPER” text. Preserve its proportions and embedded text readability; do not crop important artwork. Do not add an experience badge or numerical overlay.

**Layout:** Desktop: portrait and introduction in a balanced two-column composition, with optional short capability themes only when supported by the approved services. Mobile: portrait first or after the heading, followed by copy; avoid text overlays on the face. Do not include unsupported badges such as “Business Focused,” “Detail Oriented,” or “Always Improving” as factual achievements; the same ideas can be conveyed in the section's writing and design.

### 2.7 Contact CTA

**Purpose:** Route visitors who want to submit a structured inquiry to the internal Contact Page.

| Element | English | Arabic |
| --- | --- | --- |
| Heading | Have a project in mind? | هل لديك مشروع تعمل عليه؟ |
| Supporting copy | Tell me what you need, and we can discuss the right next step. | أخبرني بما تحتاج إليه، ولنناقش الخطوة المناسبة لمشروعك. |
| CTA | Get in Touch | تواصل معي |
| Destination | Internal Contact Page, localized under `/en/contact/` and `/ar/contact/` | صفحة التواصل الداخلية باللغة المناسبة |

Keep this CTA section visually strong but less prominent than the hero. Use a navy/charcoal surface, electric blue action, and only a small orange detail if needed. Do not use an unrelated building photograph or imply guaranteed business growth. The Contact Page must offer its structured inquiry form and WhatsApp Business as an alternative. The form endpoint, delivery, privacy notice, and actual WhatsApp destination remain launch requirements, not assumed functionality.

### 2.8 Footer

**Purpose:** Provide concise secondary navigation, brand context, and confirmed professional links.

| English | Arabic |
| --- | --- |
| AHMED.TECH.EG | AHMED.TECH.EG |
| Websites That Drive Growth. | مواقع تصنع نمو أعمالك. |
| Home · Projects · Services · About · Contact | الرئيسية · المشاريع · الخدمات · نبذة عني · التواصل |
| LinkedIn | LinkedIn |
| GitHub | GitHub |
| © AHMED.TECH.EG | © AHMED.TECH.EG |

Use the documented LinkedIn and GitHub URLs in Brand Identity. Do not show a newsletter form, “Stay Updated” signup, social accounts, privacy/terms pages, or years in a copyright date unless the destinations, data handling, and date are confirmed. Include a Privacy link only after a privacy page exists and the contact form's handling is documented.

**Layout:** Desktop footer may use two or three restrained columns. On mobile, stack brand, links, and social destinations. Keep target size and contrast comfortable, and use visible labels or accessible names for any icon links.

## 3. Desktop and Mobile Design Audit

### Preserve from approved references

- Dark, premium editorial atmosphere with generous negative space.
- Strong headline hierarchy and clear left/right or top/bottom section rhythm.
- The confirmed portrait-led hero and About imagery, preserving the full composition and embedded “WEB DEVELOPER” lettering.
- A visually distinctive lead project plus two supporting cards.
- Clear separation between the Services, process, About, CTA, and footer regions.
- A mobile layout designed specifically for a narrow viewport, retaining the same content order and clarity.

### Adjust before implementation

- Use the exact approved slogan and confirmed CTAs; the SVG hero wording and buttons predate the current decisions.
- Remove the unverified `2.5+`, `15+`, and `250+` metric cards. Include the confirmed “Available for New Projects / متاح لاستقبال مشاريع جديدة” status line with restrained styling.
- Make blue the primary interactive color. The reference uses orange for buttons, outlines, labels, icons, and emphasis far more than the approved “minimal orange” constraint allows.
- Remove or greatly reduce platform marks. In particular, do not make Webflow and Squarespace appear equal in proficiency to WordPress, Elementor, and Duda.
- Add visible demo labels to Dubai Property Advisor and SmileCare. The reference's generic “Real Estate” and “Healthcare” labels do not communicate their demo status.
- Replace legacy claims such as “high-performing,” “fast,” and “real results” wherever they imply a measured or guaranteed result. Describe the goal or the work performed instead.
- Replace the current SVG's generic “More Than Just Web Design” headline and newsletter footer treatment with the approved services hierarchy and confirmed footer content.
- Replace the SVG's black-hoodie portrait with the confirmed portrait asset. Use the logo collection's Icon Only variant with a live AHMED.TECH.EG text wordmark; the supplied image artwork itself is not a horizontal AHMED.TECH.EG lockup.
- Add the confirmed “Available for New Projects / متاح لاستقبال مشاريع جديدة” label using a restrained, static treatment.

### Responsive rules

- Use content-driven breakpoints, CSS Grid/Flexbox, fluid typography with `clamp()`, and logical CSS properties.
- At small widths, stack hero content, place the portrait without forcing a clipped desktop crop, stack project cards, use the service hierarchy in a single column, and turn the process into a vertical sequence.
- Keep no essential text or project status available only on hover.
- Prevent horizontal overflow for Arabic and long English project titles. Test at least 320, 375, 768, 1024, and wide desktop CSS-pixel widths.
- Mobile navigation must open and close with keyboard and touch, communicate state, and avoid trapping focus unless implemented as a true modal drawer.

## 4. Image and Asset Paths

| Use | Recommended asset | Notes |
| --- | --- | --- |
| Hero / About portrait | `public/images/optimized/profile/Ahmed Tech Portfolio Portrait.webp` | 1119 × 1285 WebP; includes “WEB DEVELOPER” in the artwork. Do not duplicate that text, distort proportions, or crop important content; keep lettering readable at mobile and desktop sizes. |
| Dubai Property Advisor card | `public/images/optimized/projects/Dubai Property Advisor/hero-sec-card.webp` | 1119 × 603. Label as a fictional demo. |
| SmileCare card | `public/images/optimized/projects/SmileCare Dental Clinic/homepage-desktop-card.webp` | 1200 × 652. Label as a fictional theme demo. |
| Logisty card | `public/images/optimized/projects/Logisty/hero-sec-card.webp` | 1200 × 707. Client project image. |
| Header mark | `my logo/Icon Only-dark.png` | 1254 × 1254 PNG, RGB/no alpha. Pair with live “AHMED.TECH.EG” text; don't crop/alter the source asset. |
| Footer logo | `my logo/Primary Logo-dark.png` | 1254 × 1254 PNG, RGB/no alpha; stacked mark with “Ahmed Maher”. Use on a compatible dark surface at a size where the artwork reads clearly. |
| Favicon source | `my logo/Favicon - 64-dark.png` | 1254 × 1254 PNG, RGB/no alpha; the filename's “64” does not match its actual pixel dimensions. Derive correctly sized favicon outputs during implementation without replacing this original. |
| Browser/site icon source | `my logo/Site Icon-dark.png` | 1254 × 1254 PNG, RGB/no alpha. Use as the source variant for site/app icon outputs. |
| Social sharing | `my logo/Social Profile-dark.png` | 1254 × 1254 PNG, RGB/no alpha; profile composition includes small tagline lettering. Check legibility at the actual social preview size. |
| Intro animation | `my logo/Ahmed-Tech-Logo-Intro-Navy.mp4` | 1080 × 1920, H.264/AVC, 2.5 seconds, 75 frames (30 fps average), 430,858 bytes; no audio track detected. Use only for the one-time first-visit intro described in §5. |

All five PNG logo assets have the same 1254 × 1254 dimensions, RGB color channels, and no alpha transparency; each has an opaque dark background. Their actual filenames are `Primary Logo-dark.png`, `Icon Only-dark.png`, `Favicon - 64-dark.png`, `Site Icon-dark.png`, and `Social Profile-dark.png` (note spaces in “Icon Only” and “Favicon - 64”). Do not replace, rename, or modify originals. Derivative favicon/app-icon sizes may be generated during implementation while retaining these sources.

The corresponding detailed project screenshots are in the same optimized project folders. Use those only on case-study pages, not as additional duplicated homepage images. Since filenames/folders contain spaces, centralize the public paths in content data and ensure generated URLs are encoded safely. For project card images, supply intrinsic dimensions and responsive sizes; load below-the-fold cards lazily. The hero portrait is not an LCP background image; set fetch priority only after browser performance evidence shows it is the LCP resource. Validate image and video loading/performance before enabling the intro animation.

## 5. Interaction and Motion Requirements

- Keep motion purposeful, short, and nonessential to understanding content.
- Prefer transform/opacity transitions and avoid scroll-jacking, large parallax layers, animated counters, perpetual loops, and background/autoplay video other than the approved one-time, nonblocking logo intro.
- Use the existing logo video only for a short intro on the first visit; do not replay the full 2.5-second clip on every navigation. The homepage content remains immediately visible and usable while the intro plays.
- Treat 300–500 ms as the initial page-transition duration target. Validate perceived speed, input responsiveness, and performance before implementation; transitions must not delay access to content.
- Use a visible, consistent hover/focus state; focus state must not depend on hover.
- Honor `prefers-reduced-motion: reduce` by skipping the logo intro and disabling or reducing page transitions, reveal motion, and smooth scrolling.
- Use native anchors for navigation and native buttons for state changes. Preserve link affordance and external link announcements where useful.

## 6. SEO, Semantics, and Accessibility

- Render English at `/en/` and Arabic at `/ar/`, retaining current Astro i18n configuration and trailing slash behavior.
- Set `lang="en"` / `lang="ar"` and `dir="ltr"` / `dir="rtl"` on the document root. Use CSS logical properties and test mixed-direction names, URLs, English platform terms, and numbers inside Arabic content.
- Use one descriptive H1 per locale, followed by properly nested section headings and semantic `header`, `nav`, `main`, `section`, and `footer` landmarks.
- Provide localized title, meta description, canonical URL, Open Graph title/description/image, and `hreflang` alternates for actual matching English and Arabic pages. Do not expose a language alternate that does not exist.
- Use descriptive `alt` text for meaningful project images; empty alt for decoration. Do not encode card status or all adjacent text into alt.
- Ensure WCAG 2.2 AA-aligned contrast, keyboard operation, visible focus, meaningful link labels, reduced motion, adequate touch targets, form labels, and understandable validation/success/error feedback.
- Add structured data only when content is confirmed. Avoid ratings, reviews, credentials, or outcome schema without verifiable evidence.
- Do not add analytics or third-party trackers by default; if later approved, document purpose, consent/privacy behavior, and privacy-conscious configuration.

## 7. Astro Implementation Recommendations

The inspected project is an Astro foundation, not an implemented homepage. `astro.config.mjs` already configures `en` and `ar`, `defaultLocale: 'en'`, `prefixDefaultLocale: true`, and trailing slashes. Keep that configuration. The current localized index routes are placeholders, `SiteLayout.astro` sets locale direction, and the project currently depends only on Astro. Local font files were not found.

Suggested organization within the existing project (not a request to create it in this review):

```text
src/
├── components/
│   ├── layout/       # SiteHeader, MobileNav, SiteFooter, LanguageSwitch
│   ├── sections/     # Hero, SelectedWork, Services, Process, About, ContactCTA
│   └── ui/           # Button, SectionHeading, ProjectCard, ServiceCard
├── content/
│   └── projects/     # Localized Markdown/MDX records and verified metadata
├── data/
│   ├── homepage.ts   # EN/AR approved section copy and route labels
│   └── site.ts       # Site-wide public links/configuration, including one WhatsApp destination
├── layouts/          # Shared locale-aware SiteLayout
├── pages/
│   ├── en/           # Homepage and English routes
│   └── ar/           # Homepage and Arabic routes
└── styles/           # Tokens, global foundations, component/section styles
```

Keep presentational sections small and mostly static Astro components. Use vanilla JavaScript only for the mobile navigation or other measured interaction needs. Do not add React or a component framework for this page. Keep one centralized WhatsApp destination in site-level configuration; do not repeat literal URLs in section data or components. Do not expose a secret there: a public click-to-chat destination is public information once supplied. A contact form needs a tested backend/provider decision; HTML alone does not deliver inquiries.

Use native `<img>` with `width`, `height`, `loading`, and `decoding` for files in `public/`, or move images into Astro-managed `src/assets/` only if build-time responsive transforms are approved later. Preserve the original optimized images. Prefer an image pipeline only when the quality/responsive value warrants the dependency. Do not add MDX unless case studies require richer authored components; the existing Markdown direction is sufficient for content-first records.

Typography: Manrope and Inter local files were not found in the project scan. Noto Sans Arabic is also not present. Before implementation, confirm licensing and either add licensed local font files in an organized public font directory or choose an approved provider with appropriate privacy/performance behavior. Keep system fallbacks. Do not silently fetch remote font files or imply the intended typography is locally available.

## 8. Outstanding Decisions and Evidence Gaps

1. Supply the real WhatsApp Business URL/number for the centralized project setting. No destination is included here.
2. Choose and verify the Contact Page form delivery endpoint/backend, privacy language, and submission handling.
3. Confirm final routes for Projects, Services, About, and project case studies, plus the destinations used by localized navigation.
4. Verify the current published Dubai demo deployment and decide whether it should link from the card; its audit reports that deployment/source parity was not verified.
5. SmileCare is documented with a public GitHub repository, but a hosted public preview is not listed. Decide whether to link the repository or provide a preview after review.
6. Verify Logisty's current live website URL and confirm the role/attribution language for the case study before linking it or using first-person claims.
7. Confirm font files or a licensed delivery method for Manrope, Inter, and Noto Sans Arabic.
8. Resolve conflicting source language: `projects-ranking.md` calls Dubai Property Advisor a full real-estate platform with a real AI advisor, while the later detailed audit identifies it as a fictional demo with a fixed six-listing catalog and no live inventory or agency workflow. This specification follows the detailed audit's narrower, verifiable description. The ranking and project index also repeat a 250+ websites-managed statement; it is excluded pending evidence.
9. The approved SVG includes “2.5+ years,” “15+ projects,” “250+ websites,” “real results,” and performance/result language not verified by the reviewed evidence. Those elements must stay out of public copy until separately evidenced and approved.
10. The Brand Identity document calls the visual direction “Modern Tech Editorial” and contains an Egyptian-colloquial Arabic positioning line, while the current approved direction calls for “Premium Dark Editorial” and professional Modern Standard Arabic. This specification follows the current approved direction. Update Brand Identity only after separately reviewing and approving those changes.
11. The project index links to `dubai-property-advisor.md` and `smilecare-dental-clinic.md`, but those exact Markdown filenames are not present in the project-record folder. The available records are `DUBAI_PROPERTY_ADVISOR_FINAL_REPORT.md` and `SmileCare Dental Clinic.md`. Repair the index links during a separate documentation cleanup.
12. The Master Plan sitemap still lists unprefixed routes such as `/projects/` and `/contact/`, while the existing Astro configuration prefixes both locales (`/en/` and `/ar/`). Approve a localized route map before building navigation or case-study links.

## 9. Final Pre-Implementation Checklist

- [ ] Approve the section order and bilingual copy in this specification.
- [x] Use the confirmed portrait and approved four-step Process copy.
- [x] Inspect and map the existing logo variants and intro video for their intended uses.
- [ ] Confirm the missing URLs/routes and project attribution wording.
- [ ] Supply WhatsApp destination for one centralized setting.
- [ ] Select and test contact form delivery; prepare accurate privacy information.
- [x] Display the confirmed availability status without a response-time promise.
- [ ] Validate logo intro and page-transition performance before implementation.
- [ ] Confirm font licensing and delivery for all three language/type roles.
- [ ] Keep project demo labels and all documented limitations visible.
- [ ] Exclude unsupported metrics, testimonials, ratings, client outcomes, or guarantees.
- [ ] Review desktop and mobile design decisions against the approved SVG references and this specification.
- [ ] Build localized semantic routes with RTL and keyboard/reduced-motion support.
- [ ] Validate responsive images, SEO metadata, accessibility, contact delivery, and production behavior before launch.

