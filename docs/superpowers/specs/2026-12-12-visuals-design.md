# Visuals, charts and animation — short design

Date: 12 Dec 2026 · Builds on `2026-12-12-site-redesign-design.md`

**Intent:** make the site memorable and show data fluency without slowing it down.

**Approaches:** (A) free stock video, (B) AI-generated clip (60 credits; with Sandy's likeness), (C) Sandy films himself, (D) coded animation. **Sandy chose D** (free, real readable content, tiny). C may be added later.

**What gets built**
1. **Hero background animation (desktop only):** a darkened "analyst desk" scene drawn in code behind the hero: a spreadsheet filling row by row, Python code typing out a claims-cost model, and a right-skewed claims-cost histogram with a fitted curve drawing itself. Navy/red/gold. Loops ~14 s. Decorative (`aria-hidden`). Hidden on phones; static final frame when the user prefers reduced motion.
2. **Count-up credentials:** numbers in the strip count up once when visible (11 of 13, 7 yrs). Final text is always in the DOM for screen readers and tests.
3. **"Impact in numbers" section** (after logo bar, before Projects): four animated SVG charts in red/gold —
   - Fraud savings by year: £9.6M (FY23-24) → £12.2M (FY24-25), bars.
   - Claims turnaround: 4 hours → 190 ms ("~75,000× faster"), before/after bars.
   - Payment disputes −40%, gauge.
   - Claim severity at least −14%, gauge.
   Plus an **IFoA progress ring**: 11 of 13 segments in gold.
4. **Scroll reveal:** sections/cards fade and slide in once.

**Rules:** no new libraries; all motion respects `prefers-reduced-motion`; no layout shift; charts carry text labels so they read without animation; numbers come from `site.js` and match the existing figures.

**Non-goals:** video files, chart libraries, a person in the animation.
