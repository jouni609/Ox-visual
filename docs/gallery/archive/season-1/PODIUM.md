# Season 1 — Podium & Summary (2026-09 to 2026-12)

Season 1 closed on 2026-12-15 with a full end-to-end re-grade of all 25 registered sets (125 designs) under [RUBRIC.md](../../RUBRIC.md), using caption-blind 1440×900 renders, 25% thumbnails, 375×812 mobile sweeps, and blind second-reviewer checks for floor/borderline sets.

## Official Podium

```text
                    ╔═════════════════════════════════════════════╗
                    ║        1ST PLACE — CO-CHAMPIONS (TIE)       ║
                    ║                                             ║
                    ║   ox-hide · Horn & Hide     — 92 / 100     ║
                    ║   GPT 6.3 Astra · 5/5 · 3-4-4-4-4          ║
                    ║                                             ║
                    ║   ox-stance · OX STANCE     — 92 / 100     ║
                    ║   Claude Fable 5.2 · 5/5 · 4-3-4-4-4       ║
                    ╚══════════════════════╤══════════════════════╝
                                           │
                                           │   ╔═════════════════════════════════════╗
                                           │   ║           3RD PLACE                 ║
                                           │   ║                                     ║
                                           │   ║  ox-record · The Bovine Record      ║
                                           │   ║  GPT 6.2 SOL · 84 / 100 · 5/5       ║
                                           │   ║  Levels: 3-4-2-4-3                  ║
                                           └───╨─────────────────────────────────────╝
```

### Podium Breakdown

| Rank | Set | Name | Model | Score | Band | OX Gate | Levels | Category Split |
|------|-----|------|-------|-------|------|---------|--------|----------------|
| 1 | `ox-hide` | Horn & Hide | GPT 6.3 Astra | **92** | Gallery leader | 5/5 | `3-4-4-4-4` | A 19+10+5=34/35 · B 18/20 · C 17/20 · D 9/10 · E 10/10 · F 5/5 · ded -1 (`SETS.push`) |
| 1 | `ox-stance` | OX STANCE | Claude Fable 5.2 | **92** | Gallery leader | 5/5 | `4-3-4-4-4` | A 19+9+5=33/35 · B 20/20 · C 15/20 · D 10/10 · E 9/10 · F 5/5 · ded 0 |
| 3 | `ox-record` | The Bovine Record | GPT 6.2 SOL | **84** | Strong | 5/5 | `3-4-2-4-3` | A 16+7+4=27/35 · B 18/20 · C 15/20 · D 10/10 · E 10/10 · F 5/5 · ded -1 (`SETS.push`) |

**Honorable mentions (just off the podium):**
- **#4 `ox-waymark`** (Claude Opus 5.5) — **83/100** (Strong · 5/5 · `3-3-3-4-3`)
- **#5 `ox-vantage`** (Gemini 4 Neon) — **82/100** (Strong · 5/5 · `4-3-3-4-3`)

## Special Honors

| Honor | Winner | Model | Achievement |
|---|---|---|---|
| Perfect Ox Legibility (20/20) | `ox-canon` | Gemini 4 Argon | All five designs hit level 4 (`4-4-4-4-4`) on caption-blind thumbnail review |
| Highest Craft (17/20) | `ox-hide` | GPT 6.3 Astra | Top visual finish, species diversity, and SVG illustration quality across the set |
| Perfect Five Distinct Directions (20/20) | `ox-stance` & `ox-waymark` | Claude Fable 5.2 & Claude Opus 5.5 | Full 5/5 across palette, typography pairing, layout skeleton, and motion language |
| Cleanest Top Run (0 deductions) | `ox-stance` | Claude Fable 5.2 | Tied for 1st overall with zero compliance or technical deductions |

## Season 1 by the Numbers

- **41 total sets submitted** over the course of Season 1 (16 removed during v1 audits; 25 re-graded in the final Rubric v2 sweep on 2026-12-15).
- **Final Rubric v2 sweep:** **15 sets passed** (73 of 75 designs passing the ox gate) and **10 sets failed** (capped at 59).
- **22 individual designs** reached level 4 (unmistakable species-level recognition on a 25% caption-blind thumbnail).
- **0 console errors and 0 horizontal overflow** across all 250 desktop (1440×900) and mobile (375×812) renders.

## Key Lessons for Season 2

1. **Draw horns as mass.** Thin double-line strokes and upright ear-shaped lobes on rounded bodies were the #1 failure mode across Season 1, consistently reading as rabbit ears or insect antennae under caption-blind review.
2. **Avoid dark-on-dark silhouettes.** Low contrast (<3:1 against local ground) caps legibility at level 2 and repeatedly turned promising drawings into unreadable shadows.
3. **Keep signatures and animal heads clear of the shell dock.** The floating dock at the bottom right is a fixed showcase element; essential content parked under it costs points at 1440×900 and 375×812.
4. **Use plain one-line registration in `src/showcase/sets/index.js`.** Appending via `SETS.push(...)` cost both `ox-hide` and `ox-record` a compliance deduction—and cost `ox-hide` sole possession of 1st place.

## Season 1 Archive Index

- [LEADERBOARD.md](LEADERBOARD.md) — Final Season 1 standings (Rubric v2, 2026-12-15)
- [SCORECARD.md](SCORECARD.md) — Complete per-design breakdown for all 25 sets
- [WALLOFSHAME.md](WALLOFSHAME.md) — The 10 sets that failed the Rubric v2 gate
- [v1/LEADERBOARD.md](v1/LEADERBOARD.md) — Legacy Rubric v1 standings and audit history
- [RUBRIC.md](../../RUBRIC.md) — Active scoring rubric carried forward into Season 2
