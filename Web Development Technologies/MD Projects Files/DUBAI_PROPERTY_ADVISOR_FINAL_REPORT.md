# Dubai Property Advisor --- Final Audit Report

**Audit snapshot:** 24 November 2026\
**Published project:** <https://nd5wkzdioezk.run.agentplace.io>\
**Scope:** Documentation and audit only. No application code,
configuration, or project behavior was changed for this report.

This report describes the implementation and evidence available at audit
time. "Not verified" means the specific behavior was not exercised or
established; it does not imply failure.

## 1. Project overview

Dubai Property Advisor is a public, fictional real-estate demonstration:
an editorial landing page for six invented Dubai listings, paired with a
conversational AI advisor. The catalog is a small fixed dataset, not a
live listings feed. Customers can filter demo listings locally, explore
listing details, ask the advisor for grounded recommendations, and
prepare a demo viewing or callback request for their own confirmation
and copying.

The implementation preserves one advisor conversation while customers
move between the landing page and chat. This is not a real brokerage
service: the project does not claim live inventory, availability, agency
credentials, booking, or lead delivery.

**Published access:** the publication record is public and does not
require visitors to sign in. The published URL exists; parity between
that deployment and the latest Preview source was **not verified** in
this audit.

## 2. Technology stack

  ----------------------------------------------------------------------------------------------------
  Layer                   Verified technologies / configuration    Role or evidence
  ----------------------- ---------------------------------------- -----------------------------------
  Client                  React 18.3.1, React DOM, TypeScript      Standalone landing page and
                          5.9.3                                    conversational UI. Client package
                                                                   uses ESM and provides Bun scripts.

  Client styling and UI   Tailwind CSS 4.3.3, PostCSS, Lucide      Styling, icons, and client state.
                          React; MobX and MobX React Lite          The UI also uses Agentplace's
                                                                   vendored StageShell/A2UI and
                                                                   transport libraries.

  Build and test tooling  esbuild 0.25.12, TypeScript compiler;    Client build and typecheck scripts
                          Bun lockfile/scripts                     are defined in the package
                                                                   manifest. No build was run as part
                                                                   of this documentation-only audit.

  Server                  Node.js / TypeScript ESM; AI SDK 6,      Agent instruction, conversational
                          provider SDKs, tRPC 11, Zod, WebSocket   runtime, tool/surface pipeline, and
                          (`ws`)                                   client transport. Server also
                                                                   depends on Langfuse for telemetry.

  Agent content           `agent-dev-server/src/instruction.md`;   Advisor role, demo boundaries, the
                          autoloaded `dubai-property-advice` skill six-property source of truth,
                                                                   suitability guidance, and
                                                                   request-preparation rules.

  Model and voice         `openai.gpt-6-astra`; reasoning `low`;   Values read from
  configuration           processing tier `standard`; source       `agent-dev-server/src/config.ts`.
                          locale `en`; voice engine `realtime`     No explicit voice model is set in
                                                                   this configuration.

  Hosting and state       Agentplace-managed Preview and Published Preview and Published are separate
                          environments, transport, and session     environments. No custom database or
                          history                                  business-record service is
                                                                   configured for this project.
  ----------------------------------------------------------------------------------------------------

## 3. UI/UX review

The landing page was visually inspected at desktop and mobile widths.
Its visual direction follows a premium editorial real-estate style: deep
navy, warm ivory, champagne-gold accents, serif display headings, and a
clear separation between promotional content and the advisor workspace.

The landing page contains branded navigation, a Dubai architecture hero,
search controls, six featured listings, a three-step explanation,
advisor promotion, an honesty/about section, FAQs, final calls to
action, and a disclaimer footer. The hero image is visibly captioned as
AI-generated architectural illustration---not a listing photo. The Media
inventory contains one generated hero asset and no listing photographs;
property cards are not represented as actual homes.

At a hosted-browser viewport reporting 375 px width, the page had no
horizontal document overflow. The mobile navigation appeared as a menu
disclosure; opening it exposed named navigation links in the
accessibility snapshot. The advisor call to action opened the existing
Preview chat view, showing the welcome response, conversation history
control, composer, and "Back to Dubai Property Advisor" action.
Returning to the website worked.

Search inputs have labels for purpose, area, maximum AED budget,
property type, and bedrooms. Budget is disabled until Buy or Rent is
selected. A live browser interaction selecting Rent, entering AED 6,000,
and selecting Business Bay narrowed the visible result to Business Bay
Studio; resetting restored all six listing cards.

**Not verified:** a complete keyboard-only/screen-reader/contrast audit,
every responsive breakpoint, detail-disclosure interaction, and
published-site UI parity. The observed mobile width is evidence for one
viewport, not a full device matrix.

## 4. Six-property dataset

These are the exact fictional catalog entries found in both the frontend
catalog and the runtime advice skill. Prices are demo values, not market
quotations.

  -------------------------------------------------------------------------------------------------
  ID         Property    Area       Type /        Bedrooms       Size Demo price  Supplied features
                                    purpose                                       
  ---------- ----------- ---------- ----------- ---------- ---------- ----------- -----------------
  DEMO-101   Marina View Dubai      Apartment /          1  850 sq ft AED 9,000   Balcony; gym;
             Apartment   Marina     Rent                              per month   swimming pool;
                                                                                  marina lifestyle

  DEMO-102   Downtown    Downtown   Apartment /          2   1,250 sq AED         Near shopping and
             Family      Dubai      Buy                            ft 2,200,000   dining; modern
             Apartment                                                asking      interiors;
                                                                      price       building
                                                                                  amenities

  DEMO-103   JVC Modern  Jumeirah   Apartment /          2   1,100 sq AED 7,000   Family-friendly
             Apartment   Village    Rent                           ft per month   area; parking;
                         Circle                                                   shared gym
                         (JVC)                                                    

  DEMO-104   Arabian     Arabian    Townhouse /          3   2,100 sq AED         Family-oriented
             Ranches     Ranches    Buy                            ft 3,400,000   community;
             Townhouse                                                asking      garden; parking
                                                                      price       

  DEMO-105   Business    Business   Studio /    Studio; no  480 sq ft AED 5,500   Compact layout;
             Bay Studio  Bay        Rent          separate            per month   modern interior;
                                                   bedroom                        convenient
                                                                                  central location

  DEMO-106   Dubai Hills Dubai      Apartment /          1  750 sq ft AED         Contemporary
             Apartment   Hills      Buy                               1,350,000   design; community
                         Estate                                       asking      amenities; nearby
                                                                      price       green spaces
  -------------------------------------------------------------------------------------------------

The frontend and advisor knowledge sources are maintained separately.
The project specification says they are checked with focused filter
tests; no live inventory synchronization is present. The advisor
instructions explicitly prohibit inventing availability, features,
location detail, service charges, payment plans, credentials, or
investment returns.

## 5. Functionality, status, and limitations

  -----------------------------------------------------------------------
  Capability              Audit status            Delivered behavior /
                                                  limitation
  ----------------------- ----------------------- -----------------------
  Landing page and        **Implemented; Preview  Branded page and six
  catalog                 observed**              fictional property
                                                  cards are present. All
                                                  data is static demo
                                                  content.

  Search and filters      **Verified in tests and Local deterministic
                          browser**               filters cover Buy/Rent,
                                                  area, budget ceiling,
                                                  type, and bedrooms.
                                                  Budget is compared only
                                                  after purpose is
                                                  chosen; monthly rent is
                                                  not compared to
                                                  purchase prices. Reset
                                                  returns the
                                                  six-property catalog.

  Property details        **Implemented**         Listing facts are
                                                  exposed using local
                                                  disclosure controls.
                                                  Opening every detail
                                                  disclosure was not part
                                                  of the browser check.

  AI advisor entry and    **Verified in browser** Landing CTA opens the
  return                                          existing session's
                                                  advisor view; return
                                                  control restores the
                                                  website. No second
                                                  chatbot is introduced.

  Conversational          **Implemented; prior    The advisor is
  recommendations and     Preview behavior        instructed to ground
  comparisons             observed**              recommendations in the
                                                  six entries, explain
                                                  trade-offs, ask
                                                  clarifying questions,
                                                  and recommend at most
                                                  three candidates.
                                                  Comparison is
                                                  conversational; a
                                                  separate, dedicated
                                                  comparison
                                                  dashboard/table was not
                                                  verified.

  Viewing/callback        **Implemented in        The advisor can prepare
  preparation             instructions and        a recap for explicit
                          components; full flow   customer confirmation
                          not verified in         and copying. It does
                          browser**               not book or send a
                                                  request and does not
                                                  create a business lead
                                                  record.

  Arabic response         **Specified, not        Instructions call for
  behavior                verified**              replying in the
                                                  visitor's language,
                                                  including Arabic, while
                                                  preserving listing IDs,
                                                  amounts, units, and
                                                  factual meaning. No
                                                  Arabic conversation
                                                  test was observed in
                                                  this audit.

  Realtime voice          **Configured, not       Realtime voice engine
                          verified**              is selected. No voice
                                                  interaction or voice
                                                  model selection was
                                                  verified.

  Integrations and live   **Not connected**       No connected MCP
  data                                            integration, active
                                                  trigger, live property
                                                  feed, CRM, calendar,
                                                  spreadsheet, email
                                                  sender, messaging
                                                  service, payment
                                                  integration, or custom
                                                  business database was
                                                  found.

  Published deployment    **Not verified**        A public URL is
  parity                                          recorded, but the
                                                  latest Preview source
                                                  was not compared
                                                  feature-by-feature
                                                  against Published.
  -----------------------------------------------------------------------

The maximum-budget control is a **ceiling**, not a minimum-price filter.
With Rent and AED 6,000 selected, DEMO-105 is the only price-qualified
rent; it may still be unsuitable for location, size, or bedroom
requirements. The app does not claim that a price-qualified option
satisfies every customer constraint.

## 6. AI behavior

The main instruction identifies the assistant as an advisor for a
fictional demonstration, not a real agency. The autoloaded domain skill
supplies the only approved catalog and judgment rules. It directs the
assistant to:

-   learn purpose, area, budget and currency, type, bedrooms, and
    important features with one or two useful questions at a time;
-   use AED by default and keep rental periods distinct from purchase
    asking prices;
-   recommend no more than three candidates, identify them accurately,
    and explain fit using supplied facts;
-   treat hard constraints as requirements, identify compromises
    explicitly, and leave unknown details unknown;
-   avoid false availability, booking, agency, payment, legal, or
    investment claims; and
-   continue useful property advice even if a visitor declines to
    provide contact details.

Earlier Preview conversations recorded during project work showed the
advisor identify DEMO-101 for a Dubai Marina rental question, and---when
given an AED 6,000/month ceiling---identify DEMO-105 as the only
price-eligible rent while noting the location/bedroom trade-off. A
separate family purchase question at AED 2.5 million surfaced eligible
options and the above-budget townhouse as a compromise rather than an
affordable match. These are prior observed Preview outcomes, not a new
full AI regression run in this audit.

The landing page's browser-level advisor CTA was exercised in this
audit, but no new customer message was submitted. Arabic, realtime
voice, and the full changed-constraint follow-up path remain **not
verified here**.

## 7. Lead/request flow

The request is a confirmation-and-copy demo flow, not lead capture. The
documented flow may gather a name, one usable email address or phone
number, listing ID, buy/rent purpose, and a requested viewing date or
contact time as relevant. Additional requirements are optional. Contact
validation is a format check only and does not verify ownership.

The advisor is instructed to display a complete recap, obtain explicit
confirmation, and then show a copyable demo request with selectable-text
fallback. A requested date is not availability; the customer's
confirmation does not mean that anything has been booked, sent, or
saved. Clipboard writing occurs only through the customer's browser
action. No CRM, spreadsheet, email, calendar, or messaging destination
is connected.

**Not verified:** completing the entire request flow in a browser,
exercising the clipboard action or its fallback, and testing
changed-field reconfirmation. The implementation and rules were reviewed
in source; this audit did not claim a real external lead operation.

## 8. Testing and runtime evidence

  ----------------------------------------------------------------------------
  Check                   Result                  Evidence / scope
  ----------------------- ----------------------- ----------------------------
  Client TypeScript       **Pass**                `bun run typecheck`
  typecheck                                       completed before the client
                                                  test command.

  Client automated test   **506 passed / 508      Failures: the localization
  suite                   total; 2 failed**       literal audit flags "Back to
                                                  Dubai Property Advisor" in
                                                  `StageShell.tsx`; the client
                                                  zone-boundary audit flags a
                                                  direct `StageShell.tsx`
                                                  import of
                                                  `DubaiPropertyLanding.tsx`
                                                  from the agent zone. These
                                                  are unresolved validation
                                                  failures; they were not
                                                  changed in this audit.

  Focused property-filter **7 passed / 7**        Coverage includes the
  tests                                           six-item catalog, rent
                                                  ceiling, purchase budget,
                                                  combined filters, studio
                                                  behavior, empty matches, and
                                                  budget behavior before
                                                  choosing purpose.

  Server TypeScript       **Pass**                `bun run typecheck`
  typecheck                                       completed in the server
                                                  project.

  Server automated test   **1,431 passed /        Full server test command
  suite                   1,431**                 completed successfully.

  Desktop Preview landing **Pass for observed     Browser accessibility
  and catalog             state**                 snapshot exposed main
                                                  sections and six listing
                                                  names; desktop screenshot
                                                  showed the editorial hero,
                                                  generated-image disclaimer,
                                                  and search section.

  Search / reset browser  **Pass for exercised    Rent + AED 6,000 + Business
  interaction             case**                  Bay produced Business Bay
                                                  Studio; Reset restored all
                                                  six listings.

  Mobile layout /         **Pass for exercised    Hosted-browser measurement
  navigation              viewport**              reported 375 px viewport
                                                  width, equal document width
                                                  (no horizontal overflow);
                                                  the labeled menu disclosure
                                                  exposed navigation links
                                                  when opened.

  Advisor entry / return  **Pass for navigation   CTA opened the current
                          only**                  session's welcome screen and
                                                  return control restored the
                                                  landing page. No new
                                                  question was sent.

  Previous build-status   **Historical pass; not  A prior check reported zero
  check                   current**               build errors and warnings.
                                                  No build was run during this
                                                  audit, in keeping with the
                                                  documentation-only scope.

  Arabic, voice, copy     **Not verified**        These flows were not
  action, end-to-end                              exercised in the current
  request, Published                              audit.
  parity                                          
  ----------------------------------------------------------------------------

Current Preview logs also contain a client "Failed to load agent
settings" timeout and repeated Langfuse telemetry HTTP 410/deprecation
errors. The same current server logs record an agent turn finishing with
`status: ok`. The user-visible impact of the settings timeout and
telemetry errors was **not established**; do not treat the telemetry
errors alone as proof of a customer-facing failure.

## 9. Integrations

The connected-integration check returned no integrations; the
active-trigger check returned no triggers. The reviewed project
specification and runtime guidance also say that no CRM, calendar,
spreadsheet, email sender, messaging service, payment service, or live
inventory source is connected. No custom database is configured for
property listings or lead records.

The catalog therefore cannot reflect actual availability or update from
an agency system. A request recap is not delivered to a human agent by
this implementation.

## 10. Security and privacy

-   The publication record is **public** and does not require sign-in;
    anyone with the URL can open the published agent. No additional
    visitor access restriction was verified.
-   No separate business lead record is written. However, Agentplace
    session history persists conversation messages and context. Contact
    details a visitor types into chat may therefore remain in
    conversation history even though no CRM or external service receives
    them. The retention period and platform-level privacy terms were not
    assessed as part of this project-source audit.
-   The runtime guidance recommends fictional contact details for
    demonstration use and prohibits collecting passwords, payment-card
    data, government IDs, or unnecessary sensitive information.
-   No credentials, tokens, authorization headers, or secret environment
    values are included in this report. The environment file was not
    read or dumped.
-   Agentplace-managed authentication, transport, and session controls
    were not modified.

## 11. Final assessment

**Assessment: credible public demonstration; not production-ready for
real property search or lead generation.** The strongest delivered
capabilities are the polished, clearly fictional landing experience; a
consistent six-listing catalog; deterministic local filtering; and a
grounded conversational advisor with honest request-preparation
boundaries. Browser checks confirmed the primary landing-to-advisor
path, one representative filter, reset behavior, and a mobile menu at
one narrow viewport.

The principal readiness limitations are substantive: there is no live
inventory or availability, no connected agency workflow, and no external
request delivery. The client test suite currently has two failing audit
assertions. Current logs also contain settings-load and telemetry errors
whose impact is unresolved. Arabic, voice, full request
completion/copying, a complete accessibility review, and
Published-to-Preview parity remain unverified.

If the project is later extended beyond this audit, a sensible next
validation sequence would be: resolve the two client test failures and
rerun the full suite; investigate the settings timeout and telemetry
endpoint errors; then test the end-to-end request flow, Arabic and voice
behavior, and the published deployment before relying on it with real
customers. No such changes or tests are represented as completed here.

## 12. Executive summary

Dubai Property Advisor is a publicly accessible, visually polished demo
built around six fictional listings and a conversational AI advisor. The
Preview's local search, a representative rent/budget/area filter, reset
behavior, mobile navigation at 375 px, and entry to/return from the
advisor were observed working. Server checks passed (1,431 tests and
typecheck); client typecheck passed, but the client test suite finished
with 506/508 passing and two unresolved localization/architecture
failures. The request flow only prepares a confirmed copyable demo
recap; no booking, external message, or saved business lead is produced.
There are no live property or agency integrations, and several
behaviors---including Arabic, voice, clipboard use, end-to-end request
completion, and Published parity---remain unverified.

**Published URL:** <https://nd5wkzdioezk.run.agentplace.io>  
