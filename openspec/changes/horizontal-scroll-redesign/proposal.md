# Proposal: Horizontal Scroll Storytelling Redesign

**Change ID:** `horizontal-scroll-redesign`
**Status:** Proposed
**Author:** User + Claude Sonnet 4.5
**Created:** 2026-01-17

## Problem Statement

The current vertical scrollytelling implementation uses heavy, boxy components that don't align with modern technical interface storytelling. The experience feels dated and cluttered:

- **Vertical scrolling** is conventional and lacks the cinematic flow needed for data storytelling
- **Heavy card-based components** with excessive borders, padding, and backgrounds create visual noise
- **"Tell not show"** approach with too much explanatory text instead of letting visuals communicate
- **Inconsistent information architecture** across different sections
- **No coherent design system** for minimal, high-impact components

## Proposed Solution

Transform "For The Gram" into a **horizontal scrolling experience** with minimal, purpose-driven components that prioritize visual storytelling over textual explanation.

### Core Principles

1. **Horizontal Progression** - Natural left-to-right reading flow with cinematic pacing
2. **Minimal Footprint** - Strip away boxes, borders, excessive padding; let content breathe
3. **Show, Don't Tell** - Data visualizations and lyric quotes speak for themselves
4. **Consistent System** - Unified component design language across all sections
5. **Technical Interface** - Clean, Swiss-style typography and information hierarchy

### Key Changes

#### 1. Horizontal Scroll Architecture
- Replace vertical scroll with horizontal snap-scroll sections
- Each "chapter" becomes a full-viewport panel
- CSS `scroll-snap` for precise section positioning
- Smooth momentum-based scrolling with native feel

#### 2. Minimal Component System
- **No card backgrounds** - content floats on white canvas
- **No borders** - use whitespace and typography for hierarchy
- **Minimal color** - Hot pink (#FF006E) for accents only
- **Swiss typography** - System fonts, generous whitespace, clear hierarchy
- **Ghost buttons** - Underlines and hover states, no filled backgrounds

#### 3. Streamlined Information Architecture

**Section Flow:**
1. **Hero** (full screen, title + subtitle only)
2. **Timeline** (full-width dot visualization, minimal text)
3. **Lyric Moment 1** (large quote, artist/track, matched term highlighted)
4. **Genre Evolution** (full-width stacked area chart)
5. **Lyric Moment 2** (another featured quote)
6. **Theme Clusters** (force bubble visualization)
7. **Lyric Moment 3** (featured quote)
8. **Sentiment River** (streamgraph visualization)
9. **Explore CTA** (minimal prompt to data explorer)
10. **Data Explorer** (separate horizontal-scroll interface)
11. **Methodology** (clean, list-based layout)

#### 4. Component Redesign

**Before → After:**
- `Step.svelte` (boxed cards) → Inline text overlays
- `LyricQuote.svelte` (gradient backgrounds) → Clean typography with underline accent
- Navigation (fixed header) → Minimal progress dots
- Tooltips (bordered boxes) → Floating minimal labels

### Visual Design Language

```
Typography:
- Titles: 72px, System -apple-system, 700 weight
- Body: 18px, System, 400 weight, 1.8 line-height
- Accents: Hot Pink #FF006E, Electric Blue #3A86FF (charts only)

Spacing:
- Section padding: 10vw (horizontal), 15vh (vertical)
- Element spacing: 4rem, 2rem, 1rem (scale down)
- No micro-padding/margins on components

Layout:
- Full viewport sections (100vw × 100vh)
- Content max-width: 800px (centered)
- Chart max-width: 1200px (full bleed option)

Interaction:
- Horizontal scroll-snap (mandatory)
- No scroll indicators (trust user literacy)
- Progress dots (fixed bottom-right, minimal 4px circles)
- Hover states: Color shift, no backgrounds
```

## Success Criteria

1. **Horizontal scroll works smoothly** across desktop and touch devices
2. **Visual load time <500ms** for each section (lazy load charts)
3. **Component count reduced by 60%** (current 10+ → target 4 minimal components)
4. **Information density improved** - less text, more visual communication
5. **Consistent design system** - all components follow same minimal principles

## Dependencies

- CSS Scroll Snap API (native browser support)
- Intersection Observer for section tracking (already used)
- D3.js visualizations (keep existing, restyle for minimal aesthetic)

## Migration Strategy

This is a **breaking redesign** - not backwards compatible with current vertical layout.

**Approach:**
1. Keep existing code in place
2. Create new `/horizontal` route for prototype
3. Test and iterate on new experience
4. Replace main route when ready
5. Remove old vertical components

## Risks & Mitigations

| Risk | Mitigation |
|------|-----------|
| Horizontal scroll unfamiliar to users | Add subtle scroll hint on first section |
| Mobile experience challenging | Prioritize touch gestures, optimize for swipe |
| Accessibility concerns (screen readers) | Maintain semantic HTML, ARIA landmarks |
| Browser compatibility (older browsers) | Graceful degradation to simple scroll |

## Related Changes

This proposal includes 3 spec deltas:

1. **`horizontal-navigation`** - Scroll architecture and section management
2. **minimal-components`** - Component design system and guidelines
3. **`visual-storytelling`** - Content structure and narrative flow

## Open Questions

1. Should we support vertical scroll as fallback for narrow viewports (<768px)?
2. Do we need a scroll position indicator beyond progress dots?
3. Should methodology/explore pages also use horizontal scroll?
4. What's the target performance budget for visualization sections?

## References

- [Apple Design Resources](https://developer.apple.com/design/) - Minimal interface patterns
- [Swiss Style in Web Design](https://www.smashingmagazine.com/2009/07/lessons-from-swiss-style-graphic-design/) - Typography principles
- [Horizontal Scroll Examples](https://www.awwwards.com/websites/horizontal-scroll/) - Interaction patterns
