# PHASE 02 ONLY — exceptional product design and local interactive prototype

Read AGENTS.md, PRODUCT, ARCHITECTURE, REVIEW and status/evidence. Verify Phase 01 was approved. This phase is design-first. Do not build persistence, user management, actual RSVP storage, or a full admin system. Use realistic synthetic fixtures. Implement the shared typed content/renderer contract as needed for this slice.

Design a visually compelling marketing page, theme selection, a small interactive editor preview using local fixture state, and two original guest experiences (Pressed Paper and Midnight Cinema). Each theme needs distinct layout, typography, opening motion, mobile composition and before/day/after visuals. Create original SVG decoration or use explicitly redistributable assets with license/provenance. No stolen web assets, paid services or unreviewed external scripts. Avoid generic SaaS design and excessive animation. Use content appropriate to an actual wedding, not lorem ipsum. Implement meaningful preview controls, no fake publish/save buttons: label it clearly as a prototype. Reuse semantic components; avoid duplication of business rules.

Acceptance criteria:
- Real interactive demo and accessible envelope/reveal/skip (reduced motion bypass), information readable without animation, good keyboard and focus behavior. No audio autoplay. Same renderer accepts typed content and lifecycle view state; no backend dependency for visual preview.
- Screenshots taken from actual running application: both themes and lifecycle modes, landing and editor at 360/390/768/1440 widths as applicable; long names, localized text, RTL, reduced motion. Save to documented local artifact path (avoid committing huge binary output unless requested). Check contrast, overflow, typography, touch targets, responsive layout and browser console.
- No dead interactions, missing imagery, clipped text, artificial marketing numbers or generic placeholder sections. Use no paid fonts or services. Record asset licenses and client bundle/transfer sizes as available. Provide URLs/commands for my visual review.
- Unit tests for renderer input/lifecycle fixtures as applicable; browser tests for meaningful interactions and accessibility basics. Do not claim subjective aesthetic quality from passing tests.

Give two explicit art-direction rationales, screenshots and review checklist. Identify the weakest visual element and what you would refine if I reject it. Do not build the backend until I approve the visual gate. Stop after Phase 02.
