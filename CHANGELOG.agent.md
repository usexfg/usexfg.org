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
