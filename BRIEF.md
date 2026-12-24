# BRIEF.md — Masterbrand reference site

Self-authored under explicit creative delegation. The owner directed the
constraints across the session (quoted below where verbatim); structure and
device choices are authored here and marked as decisions.

## Step 0 answers

1. **Vibe** (owner): "bold simplistic but sharp and intelligent black and
   white", ultra clean, no marketing, like a "reference implementation" for
   the brand.
2. **Journey** (existing site order, kept): hero, pillars, wallet, private
   exchange, HΞΔŦ, accrual, numbers/specs, R&D, footer brand family.
3. **Energy curve** (owner): scroll should feel "very heavy like it's
   monumental". Calm and monumental throughout, one peak at the exchange.
4. **Feeling per stage**: see feeling curve below. **Peak**: the Private
   Exchange chapter — the orbiting chain galaxy around a typographic core.
5. **Signature move seed** (owner): "Apple-like scrollable elements" plus
   maximum non-obvious detail within strict black and white. Authored move:
   the monumental chapter turn (below).
6. **Range**: premium-minimal. No decoration that is not structure.
7. **Structure** (authored decision): distinct chapters, not one unbroken
   world. A reference implementation must stay navigable and stable; a
   continuous camera flight would hide the cuts a reference site should make
   visible.
8. **Assets**: existing site code and assets only. No generated media. The
   brand is typographic; imagery stays monochrome.

## Grammar

Printed chapters (discrete pager sections on desktop, native scroll on
mobile). Filmic one-shot and worldflight lost because they optimize for a
single journey flow; a reference hub is entered at any chapter (nav, dots,
deep links) and must hold still under each. The pager is the grammar, so
weight lives in the chapter turn, not in a continuous camera.

## Signature move

**The monumental chapter turn.** Each wheel gesture on desktop advances one
chapter with a 950ms crossfade-rise on a heavy cubic-bezier, while content
inside resolves from blur. On mobile the same weight comes from scroll-driven
hero drift (CSS animation-timeline) plus heavy reveals. The footer brand
family is a draggable, snap-aligned momentum rail: eight sites, one hub,
every future world site links back here.

## Feeling curve

| Act | Feeling | Cause on screen |
|---|---|---|
| Hero | Composure | Massive serif, one eyebrow, nothing else moving fast |
| Pillars | Trust | Three numbered claims, staggered resolve, hairline rules |
| Wallet | Control | Two still bezel cards, deliberate quiet (authored silence) |
| Private Exchange | Awe (peak) | Orbiting chain system at differential speeds, typographic core |
| HΞΔŦ | Precision | Wordmark assembles over a tilde field, then two plain notes |
| Accrual | Patience | Two columns, one hairline, slow reveals |
| Numbers | Fact | Tabular figures in a plain table; no counters, no decoration |
| R&D + family | Resolution | Research columns, then the eight-site rail with Masterbrand lit |

Peak: Private Exchange (largest visual change, galaxy at full orbit).
Tell-someone sentence: "It's the site where scrolling feels like turning
pages in a stone ledger, and the footer is an eight-site switchboard."

## Score (device per beat)

| Beat | Device | Why |
|---|---|---|
| Hero | Entrance stagger + scroll drift (native) | First impression of weight |
| Pillars | Staggered blur-resolve reveal | Claims arrive one by one |
| Wallet | Stillness (authored silence) | Contrast before the peak; control reads as quiet |
| Private Exchange | Scrub/parallax orbit (peak) | Differential movement = depth without a camera flight |
| HΞΔŦ | Reveal over field | The wordmark is the mechanism, shown once |
| Accrual | Blur-resolve reveal | Patience beat before facts |
| Numbers | Static table | Authored silence: numbers do not perform |
| R&D + footer | Horizontal pan rail (drag, snap, momentum) | Lateral travel reads as "options", closing the family map |

Devices used: entrance, reveal, stillness, orbit/scrub, pan rail. Five
families, no two adjacent acts share a device except hero/pillars proximity
(entrance vs stagger are distinct families here by trigger: load vs in-view).

## Hard limits inherited

Strict black and white only. No fire or flame styling. No marketing copy:
plain terms, HΞΔŦ glyph for visible asset text, no invented numbers.
Every text token clears 4.5:1. Motion honors prefers-reduced-motion and
never hides content if an animation cannot run. Verification: screenshots
at desktop hero, stacked full page, reduced-motion hero, and 390px phone.
Not verified headlessly: felt scroll weight on real hardware, iOS momentum.
