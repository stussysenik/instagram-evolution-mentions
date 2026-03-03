# Project Narrative & Proof

Generated: 2026-03-03

## User Journey
1. Discover the project value in the repository overview and launch instructions.
2. Run or open the build artifact for instagram-evolution-mentions and interact with the primary experience.
3. Observe output/behavior through the documented flow and visual/code evidence below.
4. Reuse or extend the project by following the repository structure and stack notes.

## Design Methodology
- Iterative implementation with working increments preserved in Git history.
- Show-don't-tell documentation style: direct assets and source excerpts instead of abstract claims.
- Traceability from concept to implementation through concrete files and modules.

## Progress
- Latest commit: 36ab044 (2026-01-18) - docs: update README with horizontal scroll experience documentation
- Total commits: 18
- Current status: repository has baseline narrative + proof documentation and CI doc validation.

## Tech Stack
- Detected stack: Node.js, TypeScript, GitHub Actions, JavaScript, HTML/CSS

## Main Key Concepts
- Key module area: `.claude`
- Key module area: `openspec`
- Key module area: `src`

## What I'm Bringing to the Table
- End-to-end ownership: from concept framing to implementation and quality gates.
- Engineering rigor: repeatable workflows, versioned progress, and implementation-first evidence.
- Product clarity: user-centered framing with explicit journey and value articulation.

## Show Don't Tell: Screenshots
![Code excerpt screenshot](assets/code-excerpt-screenshot.txt.png)

## Show Don't Tell: Code Excerpt
Source: `src/app.css`

```css
/* Typography and base styles - Minimal cinematic design */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;700&display=swap');
:root {
/* Minimal palette */
--white: #FFFFFF;
--black: #1A1A1A;
--gray-100: #F8F9FA;
--gray-200: #E9ECEF;
--gray-300: #DEE2E6;
--gray-400: #ADB5BD;
--gray-500: #868E96;
--gray-600: #495057;
--gray-700: #343A40;
--accent: #FF006E;
/* Legacy support - mapped to new palette */
--hot-pink: var(--accent);
--electric-blue: #3A86FF;
--bright-orange: #FB5607;
--vivid-purple: #8338EC;
--sunny-yellow: #FFBE0B;
/* Neutral palette - Light mode */
--bg-primary: var(--white);
--bg-secondary: var(--gray-100);
--bg-tertiary: var(--gray-200);
--text-primary: var(--black);
--text-secondary: var(--gray-600);
--text-muted: var(--gray-500);
/* Chart colors - Muted for minimal aesthetic */
--color-hiphop: var(--accent);
--color-pop: #8338EC;
--color-rnb: #FB5607;
--color-rock: #3A86FF;
--color-country: #FFBE0B;
--color-electronic: #8338EC;
--color-other: var(--gray-400);
```
