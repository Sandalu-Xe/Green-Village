# Responsive verification — 8 October 2026

- Preserved all eight pages of visible copy and all 47 photographs with the existing regression tests.
- Browser viewport checks: all eight pages at 320, 390, 768, 1024 and 1440 pixels; homepage also at 375 and both sides of the 600, 620, 760, 860, 1080 and 1120 pixel breakpoints. No horizontal page overflow.
- Enlarged text: temporary export copies with root font size set to 200%, all eight pages at 320 pixels. No horizontal page overflow. This simulates enlarged relative text, not native browser zoom. Temporary copies were removed.
- Navigation: Enter opens, Escape closes and restores focus; Tab leaves the disclosure without trapping focus. Landscape menu at 844 × 390 remains scrollable and inside the viewport. Mobile menu links are at least 44 pixels tall.
- Gallery: native buttons respond to Enter and Space; focus moves to the persistent toggle after opening; expansion and gathering work, with all 47 photos available. Expansion at 320 pixels does not widen the page.
- Journey: mobile menu opens Contact successfully; existing external booking destinations remain present. No booking was submitted.
- Typecheck, ESLint, production build and all 11 regression tests pass. No browser errors observed during interaction checks.

## Remaining manual checks

Real iOS Safari and Android devices, native browser zoom, screen readers, on-screen keyboards, and throttled CPU/network conditions were not tested. Viewport emulation is not a substitute for those checks.

## Layout technique

`minmax(0, 1fr)` lets grid columns shrink below their content’s intrinsic width. Combined with wrapping and `min-width: 0` on children, long text can reflow without hiding overflow globally.

## A Warm Welcome — 9 October 2026

Replaced long clipping reveals and flying/spinning gallery entrances with 400ms one-time section entrances and an opacity-only reveal for added photos. Hero heading, image and actions render immediately. Mobile galleries use an ordinary grid even while collapsed. No animation dependency or continuous scroll handler was added.

Verified in the in-app browser: homepage gallery at 320px, Enter/Space expansion, repeated toggling, collapse, retained button focus, six collapsed / 24 expanded photos, and no horizontal overflow. Desktop expansion at 1440px also preserves focus and viewport width. Captured the 390px mobile album. No console errors observed. Typecheck, lint, production build and all 11 regression tests passed.

Reduced-motion CSS and preference listener were inspected; OS preference switching, real-phone frame rates and throttled performance were not measured in this pass. Menu opening is 220ms; closing is immediate to avoid delaying focus and hidden-state updates. The separately referenced WEBSITE_ANIMATION_GUIDELINES.md was not supplied or found.

## Editorial animation refresh — 6 December 2026

Added staged, fully opaque hero settling, a drawn gold heading accent, one-time scroll entrances for section headings, host photographs and copy, staggered cards, stronger pointer hover feedback and a short album reveal. Mobile entrances use smaller travel and no stagger. Reduced-motion and print styles disable animation; keyboard focus reveals sections immediately. No animation library, continuous animation loop or scroll event listener was added. Contact behavior and visible copy are unchanged.

Validation: production build, TypeScript, ESLint and all 16 regression/API tests passed. Browser automation was unavailable in this session, so visual quality, real-device performance and the new animation frames remain unverified. Earlier viewport checks above describe earlier revisions, not this refresh.

## Liquid Glass integration — 12 December 2026

Official GlassButton controls replace the two hero links and contact submit button; GlassTabs filters the dedicated gallery between All, Stay and Tours. Initial content and all photos remain available. A production build was run locally at http://127.0.0.1:3015 before pushing. Home, Gallery and Contact returned HTTP 200. TypeScript, application ESLint, production build and all 16 tests passed; the gallery content baseline adds only the new filter labels.

Browser UI verification could not complete: native Chrome control was interrupted, then Safari timed out. Pointer/keyboard filtering, WebGL rendering, mobile layout, reduced-motion behaviour and actual form submission through the new button are therefore not claimed as tested. Local preview is static-only and sends no email. Upstream WebGL fallback/reduced-motion handling was inspected, not exercised.

The npm audit reported 12 dependency findings, including existing Next.js and cross-spawn critical advisories. No automatic major/broad dependency fix was applied in this UI change; this requires separate remediation and verification.

## Contact action button — 12 December 2026

Integrated the official GlassActionButton for contact submission. Native form validation runs before sending; the returned promise resolves only after an accepted API response. Errors reject, retain the draft and present a retry state. Fields are disabled while sending, the synchronous pending guard blocks duplicate requests, and success resets after five seconds. Native submit semantics retain Enter-key submission. Primary booking/planning/gallery links use GlassButton with actual anchors, not simulated async success.

Validation: typecheck, ESLint, production build and all 18 tests passed. New action-promise tests cover pending resolution, rate limits, provider errors, malformed responses and network failures. The local production preview on port 3015 returned HTTP 200 for Contact and Home before push. No real email was sent. Visual animation, keyboard behaviour in a browser and real-device performance remain unverified in this pass.

## Segmented glass navigation — 12 December 2026

Adapted the GlassTabs visual concept with the library's GlassLayer on a sliding decorative pill, retaining native page links rather than changing navigation into a radio group. Hover/focus previews a link; leaving restores the current route, indicated with aria-current. ResizeObserver tracks link widths without a scroll loop. Mobile disclosure and its link destinations are preserved; its active item receives matching glass styling. Reduced motion disables CSS travel.

Typecheck, ESLint, production build and all 18 tests passed. Local production home returned HTTP 200 before push. Visual positioning, hover, keyboard focus, resize and mobile layout are implemented but not browser-verified in this pass.
