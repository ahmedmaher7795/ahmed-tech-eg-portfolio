# SmileCare Dental Clinic — WordPress Theme Demo

SmileCare is a fictional dental clinic website demo implemented as a custom WordPress theme. It demonstrates a responsive, section-based homepage, an administrator-reviewed appointment request workflow, and a local rule-based chat widget. It is a theme for an existing WordPress site, not a standalone PHP application or a live clinic service.

All clinic details, staff profiles, reviews, ratings, and appointment examples are fictional portfolio content. The interface is not connected to a real clinic or scheduling system.

## Project Overview

The theme presents a polished, single-page clinic experience while keeping WordPress setup, assets, reusable helpers, and homepage sections in separate files. Templates use WordPress APIs and translation/escaping functions. The implementation is designed to run within WordPress and relies on WordPress core for routing, theme activation, and administration.

## Key Features

- Modular PHP theme with a dedicated front-page composition and independent section templates.
- Responsive homepage sections for the hero, statistics, services, clinic story, team, technology, testimonials, appointment request demo, FAQs, and final call to action.
- Centralized SmileCare color, typography, layout, and motion tokens; accessible navigation and reduced-motion support.
- Local WebP image assets, responsive image variants, and SVG brand/icon assets.
- Homepage title, description, Open Graph, and Twitter card metadata implemented in the theme.
- Fictional appointment request form with private WordPress storage and administrator-managed request status.
- Local rule-based assistant with preset knowledge and no AI model or external chat service.

## Technical Stack

| Area | Implementation |
| --- | --- |
| Platform | WordPress theme; requires an existing WordPress installation |
| Theme languages | PHP, HTML, CSS, and vanilla JavaScript |
| Declared minimums | WordPress 6.7 and PHP 7.4, as stated in the theme header |
| JavaScript | Native ES modules enqueued with WordPress `wp_enqueue_script_module()` |
| Styles | Theme CSS files; no CSS framework or build pipeline is required |
| Fonts | Manrope headings and Inter body text, requested from Google Fonts with local system fallbacks |
| Data storage | WordPress custom post type and post metadata for appointment request demonstrations |
| Required plugins | None identified in the theme source |

The Google Fonts stylesheet is an external runtime request to `fonts.googleapis.com`; the requested font files may also be served by Google Fonts infrastructure. If that request is unavailable, CSS system fallbacks are used. No external JavaScript library is loaded by the theme.

## Architecture and Directory Structure

```text
smilecare-theme/
├── .gitignore
├── README.md
├── style.css                         # WordPress theme metadata
├── functions.php                     # Loads theme modules
├── front-page.php                    # Homepage composition
├── index.php                         # WordPress fallback template
├── header.php / footer.php           # Shared document shell
├── inc/
│   ├── setup.php                      # Theme support, menus, site icon fallback
│   ├── enqueue.php                    # Styles, fonts, and JavaScript module entry
│   ├── helpers.php                    # Asset versioning and responsive image helpers
│   ├── seo.php                        # Homepage title and social metadata
│   └── appointments.php               # Private request post type and admin workflow
├── template-parts/
│   ├── content/front-page.php         # Optional WordPress editor content
│   ├── components/chat-widget.php     # Chat widget markup
│   └── sections/                      # Independent homepage section templates
├── assets/
│   ├── css/
│   │   ├── main.css                   # Global tokens and foundations
│   │   ├── components.css             # Shared component styles
│   │   ├── components/chat-widget.css
│   │   └── sections/                  # Section-specific styles
│   ├── js/
│   │   ├── main.js                    # Module entry point
│   │   └── modules/                   # Navigation, reveal, FAQ, form, stats, chat
│   └── images/
│       ├── *.webp, *.svg              # Theme image and brand assets
│       └── responsive/                # Width-specific WebP image variants
```

`functions.php` bootstraps the files in `inc/`. `front-page.php` composes the page using WordPress template loading APIs; each section remains a separate template part. `assets/js/main.js` imports small feature modules only where their corresponding markup exists. The `.gitignore` excludes local configuration, secrets, database exports, and generated development files while leaving required theme assets eligible for version control.

## Appointment Request Workflow

The homepage form is explicitly presented as a fictional demonstration. It accepts sample first and last names, email, phone, patient type, requested service, preferred date and time, and an acknowledgment. Although an optional notes field appears in the interface, notes are not stored.

On submission, the theme performs server-side validation and creates a private `smilecare_request` WordPress record with the supported fields and a `Pending` status. The custom post type is not publicly queryable, excluded from search, and not exposed in the REST API. Administrators with the registered capabilities can review requests and set their status to Pending, Confirmed, or Cancelled. A Confirmed status means an administrator reviewed the request; it does not reserve or guarantee an appointment time.

The form does not book or confirm appointments and does not send email or SMS. It includes nonce validation, a honeypot, field validation, duplicate-submission protection, and transient-based rate limiting. Do not enter real personal, contact, or health information: submitted sample data is stored in the site's WordPress database for administrator review.

## Rule-Based Chatbot

The “SmileCare Assistant” is a deterministic, local rule-based demo, not a real AI model. Vanilla JavaScript matches visitor text and quick actions against local intent patterns and a static fictional knowledge file. It can describe listed services and demo contact information, provide appointment-form guidance, and direct visitors to FAQ sections. Pricing is deliberately not invented; individual diagnosis and treatment recommendations are out of scope.

Chat messages exist only in the current page's JavaScript memory. The widget does not persist or transmit messages, call an AI API, or connect to a backend service. Visitors are asked not to share personal or health information.

## Responsive Design and Image Optimization

The theme uses responsive CSS layouts, touch-friendly navigation and controls, and reduced-motion preferences. Local WebP images are served through WordPress theme URLs. For selected content images, the theme builds `srcset` candidates from available 480, 768, 1200, 1600, and 2000 pixel variants; the browser can choose a suitable candidate. The hero image is marked eager and high priority because it appears above the fold. SVG assets are used for the logo and interface icons.

The image optimization comparison reports an approximately **91.16% reduction in the combined file size of the five largest responsive image variants compared with their original source images**. This figure describes that image-file comparison only; it is not a total page-weight reduction or a measured performance score. No Lighthouse, Core Web Vitals, or other benchmark result is claimed here.

## Security and Privacy Considerations

- Appointment requests are private WordPress records and are intended for authorized administrator review.
- Form values are validated and sanitized on the server; values displayed in the admin are escaped. Status changes require a nonce and the relevant edit capability.
- Request records contain submitted sample contact details. The notes field is not persisted. Keep real personal and health information out of this demo.
- Chat content stays in page memory and is not sent to a server or third party.
- The theme does not include database credentials or local WordPress configuration. Keep `wp-config.php`, environment files, database exports, and secrets outside the public theme repository.
- This implementation does not replace a privacy review, production security assessment, or a real clinic's data-handling requirements.

## Local Installation and Setup

1. Set up and start a local WordPress site using LocalWP or another local WordPress environment. WordPress must already be installed and configured; this theme does not install WordPress or provide a database.
2. Place this theme directory at `wp-content/themes/smilecare-theme/` (or clone the repository directly into that location).
3. In WordPress Admin, open **Appearance → Themes** and activate **SmileCare Dental Clinic**.
4. Create or select a Home page, then set it as the static homepage under **Settings → Reading**. The theme's `front-page.php` composes the homepage sections and preserves any editor content on that page.
5. Create a navigation menu and assign it to the theme's Primary and/or Footer menu locations as needed.
6. Visit the homepage and test only with fictional sample data. Appointment requests are stored in the local WordPress database; do not use real contact or health information.

The declared minimum versions are from `style.css`; use those declared minimums when setting up a review environment. No dependency installation or build command is required by the theme. The Google Fonts request requires network access for the selected typefaces; system font fallbacks remain available.

## Demo Data and Limitations

SmileCare is fictional. The phone number, address, email address, opening hours, service descriptions, staff names and portraits, testimonials, and illustrative ratings are sample portfolio content and are not verified clinic information. Staff and review content must not be represented as real people, credentials, or patient endorsements.

The appointment workflow stores request records for local administrator review but is not a scheduling system. It has no calendar availability, appointment confirmation, email/SMS notifications, practice-management-system connection, n8n integration, or external backend. The chatbot is rule-based and does not provide clinical advice. Replace or remove all fictional data before adapting the theme for a real organization, and implement an appropriate privacy, security, and operational review first.

The current theme header declares `GPL-2.0-or-later`. That declaration does not establish the distribution rights for every bundled photograph, font, or other asset. Verify source and license rights for the code and each bundled asset before public redistribution; no separate `LICENSE` file is included here.

## Screenshots

Screenshot files are not currently included in this theme repository. The reviewed captures are in a private backup location and have not been copied. Candidate documentation paths, after review and approval:

| Proposed repository path | Candidate capture | Notes |
| --- | --- | --- |
| `docs/screenshots/homepage-desktop.png` | `homepage-desktop.png` | Clean desktop homepage capture; suitable for the primary preview. |
| `docs/screenshots/services.png` | `dental-services.png` | Service cards and section heading. |
| `docs/screenshots/appointment-request-demo.png` | `appointment-form.png` | Clearly labels the fictional form and its limitations. |
| `docs/screenshots/team.png` | `dental-team.png` | Includes visible fictional-profile context. |
| `docs/screenshots/homepage-mobile.png` | Recapture recommended | Existing mobile captures show local browser/WordPress UI; recapture logged out without the local domain or admin toolbar. |
| `docs/screenshots/homepage-tablet.png` | Recapture recommended | Existing tablet captures show local WordPress UI; recapture logged out before publication. |

Do not publish the current admin request screenshots as-is: they show the WordPress admin screen and demo contact values. The current chatbot capture also shows a visible quick-actions scrollbar, so recapture it after confirming the latest UI before using it in portfolio documentation.

## Future Improvements

- Add reviewed, clean desktop, tablet, and mobile screenshots under `docs/screenshots/`.
- Confirm code and media licensing, and document any asset-specific attribution requirements.
- Add automated theme checks for PHP, accessibility, responsive behavior, and supported WordPress versions.
- If adapting this demo for real clinic use, replace fictional content and design a reviewed scheduling, notification, consent, retention, and privacy workflow appropriate to that organization.
