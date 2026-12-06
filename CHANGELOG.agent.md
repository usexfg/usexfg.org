# CHANGELOG.agent.md

## feat/3d-galaxy-hybrid — Fuego Reserve 3D mothership

- [x] 1. Hybrid branch cut from feat/3d-exchange-galaxy, seeded from the feat/private-exchange-galaxy-3d disco-ball Fuego mothership — agent, 2026-11-27, status: DONE
- [x] 2. Fuego mothership staff: gold stem, reserve G emblem, living flame — agent, 2026-11-27, status: DONE
- [x] 3. Fuego dossier treatment (gold leaf, serif blurb, gold rules, host-network reserve) — agent, 2026-11-27, status: DONE
- [x] 4. Chain facts: network `CryptoNote; Private Reserve`, status `Mothership`, inward swap privacy `ALL`, supplies `8,000,008` both rows — agent, 2026-11-27, status: DONE
- [x] 5. Reserve G restored onto the Fuego nav house mark (gold sprite emblem) — agent, 2026-11-27, status: DONE
- [x] 6. HEAT / HΞΔŦ page restored to the feat/private-exchange-galaxy-3d implementation (hearth.js, no 3D wood plaque) — agent, 2026-11-27, status: DONE
- [x] 7. Galaxy Free Fly feature removed end-to-end (button, visor, F key, tick) — agent, 2026-11-27, status: DONE
- [x] 8. Hold-to-enter wording + flame shortened by 1/4 — agent, 2026-11-28, status: DONE
- [x] 9. Flame scale retune to 0.9 — agent, 2026-11-28, status: DONE
- [x] 10. G emblem moved down a tad — agent, 2026-11-28, status: DONE
- [x] 11. Nav + footer links evenly spaced (space-evenly) — agent, 2026-11-28, status: DONE
- [x] 12. Merge origin/master into feat/3d-galaxy-hybrid (branch wins, `-s ours`; site unchanged); add master-only SEO extras (site.webmanifest + favicons); manifest name "Fuego Reserve"; sitemap.xml preserved + valid — agent, 2026-11-28, status: DONE
- [x] 13. Title diamond-sparkle: new `diamond-sparkle-typography` skill; CS Slacker display font (`assets/fonts/CsSlackerStitchedRegularDemo-MAPAY.otf`, OFL→no; **CS Slacker is DEMO/personal-use-only — commercial license pending** from craftsupplyco); static `#diamond-sparkle-static` on titles, original white preserved, no gold, `mFadeUp` untouched, ΗΞΔŦ EB Garamond; galaxy hint "Hold to enter the galaxy"→"Hold to enter"; style v=47, galaxy3d v=36; dead fonts removed — agent, 2026-11-30, status: DONE
- [x] 14. Remove diamond sparkle from marquee (`.marquee-line span`); hero `.hero h1` + `#why-title` `font-size:clamp(3rem,3vw,3rem)`; drop mobile `.hero h1` size overrides; nav-links `space-evenly` + `flex:1` + `gap:0` across full bar (empty `.nav-logo span` left no right-push); swap copy -> "Untraceably swap into Fuego's default privacy." (untraceable-inbound claim is user copy, not independently verified; original inbound-private wording retained as fact); style v=50 — agent, 2026-11-30, status: DONE
- [x] 15. answers.html nav = index parity (8-link order, `index.html#...`, aria-current Answers, empty `.nav-logo span`, `nav-surface`, space-evenly/flex:1/gap:0; `style.css?v=51`, also fixed index empty `<span>`); TON native symbol `TON`→`GRAM` (`chain-data.js` nativeSymbol only; CoinGecko/DefiLlama ids + network name untouched; cache v=9); `Inward Swap Privacy`→`Swap Privacy` + Public/Private + fuego `ALL`→`Private` (`galaxy3d.js` v=37); hero `.hero h1` `clamp(3rem,3vw,3rem)`→`clamp(3.25rem,3.5vw,3.5rem)`; **font NOT changed — CS Slacker active, pending user name** — agent, 2026-12-01, status: DONE
- [x] 16. Display font CS Slacker→**Oblata Display by Astrid Schäfer** (`assets/fonts/OblataDisplayRegular-Zp8o8.otf`, OFL; CS Slacker asset removed); applied on index + answers + **parked-capital** (`style.css?v=52`; parked bumped from stale v=24); diamond-sparkle retained; **"Display font: Oblata Display by Astrid Schäfer"** small `.font-credit` above `<footer>` on index + parked-capital; note Oblata is OFL-free not commercial-license — agent, 2026-12-01, status: DONE
- [x] 17. Diamond sparkle OFF on answers + parked-capital (page `filter:none` reset; stays on index); parked nav=index parity (8-link space-evenly/flex, logo-only, rm "Fuego Reserve", add R&D, drop GitHub; ΗΞΔŦ kept); parked font attrib -> "Oblata Display font by Astrid Schäfer"; style.css v=53 — agent, 2026-12-02, status: DONE
- [x] 18. you-research agent-led fallback: rewrite all chain `blurb`s (unique, no deXFG mention, deXFG excluded); `Status in deXFG`→`Status in Fuego` + `.gd-val` resize (11px, wrap); `Swap Privacy` Public=white + Private=`#10b981` emerald; Monero max `∞` (`chain-data`/galaxy), Fuego circ `7,705,000`; stats TTL 10min→7d weekly (session cache) — agent, 2026-12-02, status: DONE
- [x] 19. Per-chain honest status: default `Supported in v11`; **TON = `Not supported`** (Telegram-rooted, not in v11 set); removed false blanket "Supported network · arriving with v11" — agent, 2026-12-02, status: DONE
- [x] 20. Checked ACTUAL deXFG code in `/Users/aejt/xfgo` (SwapPairCatalog.h X-macro + SwapOfferRelay.h isExecutablePair): replaced blanket status with code-backed per-chain statuses — 15 dedicated clients `Supported in v11` (+OP not listed on site), 17 generic EVM `Adapter only`, 9 UTXO/CryptoNote `Client incomplete` (incl Monero, BTC), TON `Not supported` (STAGED), Fuego `Mothership`; chain-data.js?v=11 — agent, 2026-12-02, status: DONE
- [x] 21. Fix Monero dossier: `swapPrivacy` shows **Private** (emerald), `max supply` shows **∞**; `fmtCount` handles `∞`; `applyStats` guards missing stats + forces monero max; removed wrong `gold-liquid` from privacy row; cache bump `chain-data.js?v=12`, `galaxy3d.js?v=39` — agent, 2026-12-02, status: DONE
- [x] 22. ΗΞΔŦ glyphs use body font (`var(--font-body)`) instead of EB Garamond; hero `mFadeUp` 0.8s→8s; answers+parked headings given tiny money-green tinge `#dcfcf0`; `style.css?v=56` — agent, 2026-12-03, status: DONE
- [x] 23. Network status audit: replace jargon labels with user-clear `Available`/`Coming soon`/`Reserve` (per xfgo catalog+isExecutablePair); Mothership→Reserve in dossier; plasma cg id added; robinhood/gleec descriptions clarified; TVL weekly TTL 7d confirmed; cache bump chain-data.js?v=13 galaxy3d.js?v=40 — agent, 2026-12-03, status: DONE
- [x] 24. Answers reorder: replaced "Is Fuego audited?" with "What is Aunt PoL?" (next-to-last) and moved XFG privacy to final; added amounts-public/supply-audibility note to privacy answer; JSON-LD updated — agent, 2026-12-03, status: DONE
- [x] 25. Answers: removed premine/ICO question; moved "amounts public / supply audibility" from privacy into its own final question "Why are amounts public?"; replaced visible HEAT/Heat with ΗΞΔŦ glyph across site copy (code identifiers/anchors preserved); added AGENTS.md brand rule; softened answers/parked heading tinge to #edfdf5 — agent, 2026-12-03, status: DONE
- [x] 26. Fix robinhood/gleec registry: Robinhood Chain is EVM L2 (Arbitrum Orbit, chain 4663, ETH gas) per xfgo catalog, not "listing route"; Gleec described as EVM L1 (chain 69, GLEEC gas); cache bump chain-data.js?v=14 — agent, 2026-12-03, status: DONE
- [x] 27. Gleec description updated to reflect crypto exchange/payments ecosystem (gleec.com) while keeping chain facts (EVM chain 69, GLEEC gas); cache bump chain-data.js?v=15 — agent, 2026-12-03, status: DONE
- [x] 28. Gleec description: removed chain ID from user-facing blurb — agent, 2026-12-03, status: DONE
- [x] 29. Statuses: ACTIVE+executable -> `Coming in v11`; GATED/ADAPTER/STAGED/blocked -> `Coming in v12` (per SwapPairCatalog.h + isExecutablePair); Fuego -> `Mothership` (not Reserve); removed false "Drag to fly" -> "Drag to look around"; cache bump chain-data.js?v=17 galaxy3d.js?v=41 — agent, 2026-12-05, status: DONE

### Sign-off

| Check | Result |
| --- | --- |
| Build compiles (node --check js/galaxy3d.js) | PASS (2026-11-27) |
| Galaxy runtime error check (browser console) | PASS after G texture fix (2026-11-27) |
| Dossier content check (in-browser) | PASS (2026-11-27) |
| Free Fly removal check (grep + node --check + browser console) | PASS (2026-11-27) |
| Hold-to-enter + flame scale check (node --check + browser console) | PASS (2026-11-28) |
| G-down-a-tad check (node --check + grep) | PASS (2026-11-28) |
| Nav/footer even spacing check (browser computed style) | PASS via space-evenly (2026-11-28) |
| All tasks done | YES |
