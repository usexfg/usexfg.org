# AGENTS.md — usexfg.org

## Brand / Copy Rules

- **HΞΔŦ glyph only.** Never write `HEAT`, `Heat`, or `heat` in user-facing website copy, headings, labels, meta descriptions, alt text, aria labels, or visible UI text. Always use `ΗΞΔŦ`.
- **Technical exceptions:** code identifiers, CSS class names, HTML ids, file names, URL fragments/anchors, and actual source-code references may keep `heat` where renaming would break functionality or misrepresent source code (e.g. `#heat`, `.heat-glyph`, `heat-wood-logo.js`, `m_heatSupply`). Do not rename real upstream source symbols in quoted code blocks.
- **Tone:** restraint, precision, no hype. Luxury-brand subtlety over loudness.

## Content Accuracy

- Do not invent audit claims, partnerships, supply figures, or swap support status.
- Chain/network status, supply, and TVL in the galaxy dossier must be code-backed or clearly sourced; TVL/supply stats cache TTL is 7 days.
- Swap privacy labels must reflect actual chain properties (currently only Fuego + Monero = Private).

## Workflow

- Update `CHANGELOG.agent.md` before claiming a source change complete.
- Verify with evidence (`node --check`, browser/DOM checks, or command output) before claiming done.
- Do not push to `master` without explicit instruction; feature branch pushes only when requested.
