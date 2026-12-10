# Product brief — The Living Invitation

## Objective and audience
A free, mobile-first invitation builder for nontechnical hosts and their guests. First market: the owner's local market (country/language not yet specified; do not infer from IP or chat). Initial validation in weddings; flexible event-kind field may be added when justified, but do not build extra flows now. English demo copy, translation-ready strings and RTL-aware layout; owner supplies native-language copy before a localized launch. No payments, ads, paid AI or emails/SMS in MVP. Make guest access frictionless; hosts sign in to save/publish. Aim for a prototype and evidence after 14 days, not a feature-complete business.

## Differentiation hypothesis
One link changes purpose over time: **anticipation → invitation → event-day companion → thank-you keepsake**. An invitation is an emotional object first and a practical tool second. Envelope opening is optional ceremony, not a novel feature or mandatory obstacle. Competitors already implement it. The distinguishing bet is a coherent lifecycle, distinctive editorial design, simple editing, localized experience, and graceful mobile performance. Test this with actual people rather than claiming novelty.

### Lifecycle (must be deterministic)
- Before event local calendar day: optional opening scene, names, date, place, short story/message, schedule, RSVP, calendar and directions.
- From midnight on event start's local calendar day until the event end instant (including overnight/multiday events): practical event-day layout. Show directions and next scheduled item; if no next item, show useful schedule/status. No repeated mandatory envelope. RSVP availability independently determined by deadline; no response accepted at/after deadline or event start.
- At/after end: show host's short thank-you message (or neutral default), names/date and optional creator link. Hide venue, schedule, RSVP and private/guest details from the public response payload, not just visually. No automatic photo album. Event-day mode takes precedence over pre-event mode; expired/unpublished takes precedence over all.
- Guests see correct phase on reload; an already-open page can update at a boundary without a polling storm (optional lightweight local timer/revalidation). Server clock authoritative for all writes. Editor preview can simulate states without mutating timestamps or public data.
- Host can unpublish or delete immediately. Public link expires by default 30 days after event end. Explicitly show host that the link is unlisted, NOT confidential; anyone with it can view or forward it. No promise of lifetime storage or indefinite free hosting.

## MVP experience
### Host
1. Landing page: real interactive demo; clear explanation, no fake social proof; choose a design before login. CTA “Create your invitation”.
2. Sign in, choose one of two finished art directions, enter names/title, short greeting, date/time + explicit IANA zone, venue/address, optional bounded schedule, RSVP deadline, optional thank-you text. Optional fields disappear cleanly. Native labels, concise form errors, preview and visible draft state. One explicit Save draft action; no autosave complexity.
3. Live preview using the same renderer as guest pages, including before/day/after switch. No drag-and-drop, unrestricted styling, custom HTML or raw CSS. Limited theme configuration (approved palette options only, if needed).
4. Publish validates required fields, dates, content and ownership. Create an unguessable stable share link. Host understands subsequent explicit Publish updates the live snapshot. Draft edits never leak until published; unpublish immediately revokes guest access, republish can reuse link unless rotated after leak. Provide copy/share via Web Share API with clipboard/manual fallback; QR and calendar file only if tested. No external automatic messaging.
5. Simple response dashboard: attending/not attending counts and party-size total, paginated list, CSV export (formula-safe), delete a response, unpublish and delete event. No fake live updates or advanced guest CRM.

### Guest
- Open a link with no login, no install and no cookie consent wall for essential functionality. Generic, privacy-safe social share preview by default (no real names/venue in metadata). Real server-rendered event information, not a blank SPA shell.
- Theme-specific opening experience is skippable and not the only route to content; reduced-motion mode opens directly. Main content and RSVP work with JS disabled where feasible; essential controls remain usable. No autoplay audio/video.
- Submit display name, attending yes/no, and party size (1–4 including respondent, zero when declining). No email, phone, meal allergies, date of birth or other sensitive info in MVP. One browser can update its response with an opaque cookie; another device cannot edit it without the original capability. No name-based lookup. Explain browser-dependent editing and ask host for corrections if cookie lost. Shared-link RSVPs are unverified, not an identity or capacity guarantee; host can remove duplicates/spam.
- Directions link, downloadable `.ics` (no Google integration necessary), and event-day schedule. After event: keepsake mode; discreet “Make your own invitation” link, no popup or forced share.

## Art direction — quality over template count
Create two distinct, original designs. Do not copy competitors or use third-party imagery without rights.

1. **Pressed Paper**: warm ivory paper, ink/olive accents, restrained botanical linework, engraved or letterpress-like details, high-contrast serif headline, ample negative space. Envelope or folded letter motion. Elegant, tactile, formal; an asymmetrical botanical edge and invitation-card composition.
2. **Midnight Cinema**: near-black/deep blue, warm champagne type, delicate line ornaments, expressive centered cinematic opening followed by editorial stacked sections, a soft curtain/reveal motion. Not neon, glass or gradients everywhere. Distinct composition from Pressed Paper, not a color swap.

Each design uses a shared semantic content contract but may compose blocks differently. Create design tokens for type/spacing/color, a small shared semantic component set, and theme-specific layout. Use local, licensed WOFF2 fonts (at most two families per theme, subset if safe; fallback stacks must cover target scripts); original SVG ornaments. Store provenance/license in repository. Use restrained CSS transitions/animations, transform/opacity, no animation library unless justified. Aim for <900 ms nonblocking reveal, accessible skip, no layout jumps. The editor should look calm and functional, not compete with invitations. Design the first fold at 360×800 before desktop.

### Visual review deliverables
Actual browser screenshots at 360/390/768/1440 CSS px, both themes, invitation/day/after, editor and landing, plus a long name, localized strings, RTL test, narrow viewport and reduced motion. Show real rendered results, not just component specs. Record paths and review notes. Verify no horizontal overflow, clipped names, hidden buttons, illegible contrast, generic placeholder content, dead-end controls or jumpy animation. Ask owner to approve visual direction before persistence work.

## Initial limits (explicit, adjustable after evidence)
- 3 events/account, including drafts; 250 RSVP records/event; 4 people/response; maximum 12 schedule entries. Limit date horizon to 18 months, duration to 7 days; reject past events for new publish, allow existing live event updates subject to policy. Document exact behavior for dates/re-publish. Input lengths: names/title 120 chars, greeting/thank-you 600 each, venue/address 250 each, schedule item 120, guest name 80; request payload cap 24 KiB; validate UTF-8 bytes where appropriate as well as sensible character bounds. Use plain text, no URL input except explicitly validated optional map URL (prefer deriving directions from address).
- No photo uploads, music, video, rich text, custom domain, multi-host accounts, notifications, seating chart, guestbook, payment, AI generation, or admin UI in MVP. Custom photo upload is a meaningful adoption risk; test whether hosts miss it. Add with bounded object storage only after explicit cost approval. Templates are genuinely attractive without photos.
- No public directory or search indexing of user events. Index only public marketing/demo pages. Do not advertise guest links as private. No tracking pixels, third-party scripts on guest pages other than narrowly scoped anti-abuse widget if needed; avoid persistent analytics identifiers.

## Zero-budget validation
Before building: search local-language terms, existing invitation sites, actual complaints, and cultural design patterns. Owner identifies 5 potential hosts and 10 guests; no cold sales required. Use only synthetic fixtures in public demo. Invite real pilot participants with consent; no unsolicited automated messages. Do not fake interest metrics.

Two-week targets (hypotheses, not statistically valid proof): at least 5 people attempt host flow; 3 independently create and publish within 5 minutes after sign-in; 10 guests open a real pilot link; 8 can find time/place and respond without help; 2 hosts say they would use it for an actual event and explain why. Ask which design they prefer, whether lifecycle was useful, what made them hesitate, and whether no-photo or Google-only login blocks use. Track first-hand counts manually or minimal first-party aggregates; no per-guest tracking, no analytics SDK by default. Organic discovery may take months. Keep low-cost working demos available if safe, and revisit after 30/60/90 days.

Decision: continue if meaningful voluntary creation/sharing + useful feedback and manageable cost; revise if users like the concept but fail a specific step; archive if there is no compelling problem/use or cost/safety is disproportionate. Do not infer demand from page views alone. Do not add monetization until retention/use supports it; no promises of perpetual free service.
