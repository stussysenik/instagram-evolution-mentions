# Design Document: Horizontal Scroll Storytelling

## Executive Summary

This redesign transforms "For The Gram" from a conventional vertical scrollytelling piece into a **cinematic horizontal experience** that prioritizes visual impact over textual explanation. The interface should feel like turning pages in a beautifully designed book—each section a considered composition.

---

## Design Philosophy

### The Problem with Boxes

Current web design defaults to "boxing" everything:
- Cards with borders and shadows
- Containers with backgrounds
- Buttons with fills and outlines
- Tooltips with heavy chrome

This creates **visual debt**—every box competes for attention, diluting the actual content.

### The Solution: Negative Space as Structure

Instead of using boxes to contain, we use **whitespace to separate**:

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  BOX-BASED (current)         SPACE-BASED (proposed)    │
│                                                         │
│  ┌─────────────────┐                                   │
│  │ ┌─────────────┐ │         For The Gram              │
│  │ │   Content   │ │                                   │
│  │ │   in a box  │ │         How Instagram transformed  │
│  │ │   in a box  │ │         from a photo app...       │
│  │ └─────────────┘ │                                   │
│  └─────────────────┘                                   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Architecture Decisions

### ADR-1: CSS Scroll Snap for Horizontal Navigation

**Context:** Need smooth horizontal section-to-section navigation.

**Decision:** Use native CSS `scroll-snap-type: x mandatory` with full-viewport sections.

**Rationale:**
- Native browser performance (no JavaScript scroll hijacking)
- Works with touchpad, touch, and trackball input
- Respects user scroll preferences (reduced motion)
- Predictable snap points

**Implementation:**
```css
.story-container {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
}

.section {
  flex: 0 0 100vw;
  scroll-snap-align: start;
}
```

### ADR-2: Component Minimalism

**Context:** Current components are visually heavy with backgrounds, borders, shadows.

**Decision:** Strip all components to typography + color only.

**Rationale:**
- Reduces visual noise by ~70%
- Focuses attention on content (data, lyrics, charts)
- Faster render times (no box shadows, gradients)
- Works better at all viewport sizes

**Before/After Examples:**

| Component | Before | After |
|-----------|--------|-------|
| Quote | Gradient bg, border-left, rounded corners | Large italic text, pink underline on term |
| Navigation | Fixed header, background blur, borders | Fixed progress dots (4px circles) |
| Card | Background, border, shadow, hover lift | Text only, hover underline |
| Tooltip | Bordered box with shadow | Floating text, no background |
| Button | Filled background, border, padding | Underlined text, hover color change |

### ADR-3: Single Accent Color

**Context:** Current palette has 5+ accent colors creating visual chaos.

**Decision:** One accent color (Hot Pink #FF006E) for all interactive/highlight states.

**Rationale:**
- Creates clear visual hierarchy (black text, pink = important)
- Reduces cognitive load
- Charts can use a palette, but UI elements are monochrome + pink

**Exceptions:**
- Data visualizations (sentiment, genre) keep their semantic colors
- Error states use red
- Success states use green

### ADR-4: Viewport-Based Typography Scale

**Context:** Need typography that works across horizontal sections at various viewport sizes.

**Decision:** Use viewport-relative units for headers, fixed units for body.

```css
:root {
  --title-size: clamp(3rem, 8vw, 6rem);
  --subtitle-size: clamp(1.25rem, 3vw, 1.75rem);
  --body-size: 1.125rem;
  --small-size: 0.875rem;
}
```

**Rationale:**
- Titles scale dramatically for impact
- Body text remains readable at fixed size
- Clamp prevents extreme sizes at edge cases

---

## Component Architecture

### New Component Hierarchy

```
src/lib/components/
├── layout/
│   ├── HorizontalScroller.svelte    # Main scroll container
│   ├── Section.svelte                # Full-viewport section wrapper
│   └── ProgressDots.svelte           # Minimal navigation indicator
├── content/
│   ├── Title.svelte                  # Hero/section titles
│   ├── Quote.svelte                  # Minimal lyric quotes
│   └── Prose.svelte                  # Body text blocks
├── viz/
│   ├── Timeline.svelte               # (existing, restyle)
│   ├── StackedArea.svelte            # (existing, restyle)
│   ├── ForceBubbles.svelte           # (existing, restyle)
│   └── SentimentRiver.svelte         # (existing, restyle)
└── explorer/
    ├── FilterBar.svelte              # Minimal filter UI
    └── ResultsList.svelte            # Text-based results
```

### Removed Components

- `Step.svelte` → replaced by `Section.svelte` (no card styling)
- `Scroller.svelte` → replaced by `HorizontalScroller.svelte`
- `Tooltip.svelte` → replaced by inline text labels
- `LyricQuote.svelte` → replaced by `Quote.svelte` (minimal)

### Component Specifications

#### HorizontalScroller.svelte

```svelte
<script>
  let { children } = $props();
  let container;
  let currentSection = $state(0);

  // Track scroll position with Intersection Observer
  // Emit section changes for progress dots
</script>

<div class="scroller" bind:this={container}>
  {@render children()}
</div>

<style>
  .scroller {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none; /* Hide scrollbar */
  }
  .scroller::-webkit-scrollbar { display: none; }
</style>
```

#### Section.svelte

```svelte
<script>
  let { children, align = 'center' } = $props();
</script>

<section class="section" data-align={align}>
  {@render children()}
</section>

<style>
  .section {
    flex: 0 0 100vw;
    min-height: 100vh;
    scroll-snap-align: start;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 10vh 10vw;
  }
  .section[data-align="start"] { justify-content: flex-start; padding-top: 20vh; }
  .section[data-align="end"] { justify-content: flex-end; padding-bottom: 20vh; }
</style>
```

#### Quote.svelte

```svelte
<script>
  let { text, artist, track, highlight } = $props();

  // Highlight the matched term
  const highlighted = text.replace(
    new RegExp(`(${highlight})`, 'gi'),
    '<span class="highlight">$1</span>'
  );
</script>

<figure class="quote">
  <blockquote>{@html highlighted}</blockquote>
  <figcaption>{track} — {artist}</figcaption>
</figure>

<style>
  .quote {
    max-width: 800px;
  }
  blockquote {
    font-size: clamp(1.5rem, 4vw, 2.5rem);
    font-style: italic;
    line-height: 1.4;
    margin: 0 0 1rem 0;
  }
  figcaption {
    font-size: 0.875rem;
    color: var(--text-muted);
  }
  :global(.highlight) {
    color: var(--accent);
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 4px;
  }
</style>
```

#### ProgressDots.svelte

```svelte
<script>
  let { total, current } = $props();
</script>

<nav class="progress" aria-label="Story progress">
  {#each Array(total) as _, i}
    <button
      class="dot"
      class:active={i === current}
      aria-label="Go to section {i + 1}"
      aria-current={i === current ? 'step' : undefined}
    />
  {/each}
</nav>

<style>
  .progress {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    display: flex;
    gap: 0.5rem;
    z-index: 100;
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    border: none;
    background: var(--text-muted);
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
  }
  .dot.active {
    background: var(--accent);
    transform: scale(1.25);
  }
  .dot:hover:not(.active) {
    background: var(--text-secondary);
  }
</style>
```

---

## CSS Design System

### Root Variables

```css
:root {
  /* Colors - Minimal palette */
  --white: #FFFFFF;
  --black: #1A1A1A;
  --gray-100: #F8F9FA;
  --gray-300: #DEE2E6;
  --gray-500: #868E96;
  --gray-700: #495057;
  --accent: #FF006E;

  /* Semantic aliases */
  --bg: var(--white);
  --text-primary: var(--black);
  --text-secondary: var(--gray-700);
  --text-muted: var(--gray-500);
  --border: var(--gray-300);

  /* Typography */
  --font-system: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  --font-serif: 'Georgia', 'Times New Roman', serif;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 1rem;
  --space-4: 2rem;
  --space-5: 4rem;
  --space-6: 8rem;

  /* Chart colors (for data viz only) */
  --chart-pink: #FF006E;
  --chart-orange: #FB5607;
  --chart-yellow: #FFBE0B;
  --chart-blue: #3A86FF;
  --chart-purple: #8338EC;
  --chart-green: #06D6A0;
}
```

### Typography Classes

```css
.title {
  font-family: var(--font-system);
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--accent);
  margin: 0;
}

.subtitle {
  font-family: var(--font-system);
  font-size: clamp(1.25rem, 3vw, 1.75rem);
  font-weight: 400;
  line-height: 1.5;
  color: var(--text-secondary);
  max-width: 600px;
}

.body {
  font-family: var(--font-system);
  font-size: 1.125rem;
  font-weight: 400;
  line-height: 1.8;
  color: var(--text-primary);
}

.small {
  font-family: var(--font-system);
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.6;
  color: var(--text-muted);
}

.label {
  font-family: var(--font-system);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-muted);
}
```

### Utility Classes

```css
/* No boxes - just space */
.mt-1 { margin-top: var(--space-1); }
.mt-2 { margin-top: var(--space-2); }
.mt-3 { margin-top: var(--space-3); }
.mt-4 { margin-top: var(--space-4); }
.mt-5 { margin-top: var(--space-5); }

/* Text alignment */
.text-center { text-align: center; }
.text-left { text-align: left; }

/* Accent color */
.accent { color: var(--accent); }

/* Links - underline only */
a {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-underline-offset: 3px;
}
a:hover {
  color: var(--accent);
}
```

---

## Interaction Design

### Scroll Behavior

1. **Desktop (trackpad/mouse wheel)**
   - Horizontal scroll with momentum
   - Snap to section boundaries
   - Supports shift+scroll for horizontal

2. **Touch (mobile/tablet)**
   - Swipe left/right to navigate
   - Native scroll feel
   - Snap on release

3. **Keyboard**
   - Arrow keys navigate sections
   - Home/End for first/last
   - Tab navigates interactive elements

### Progress Indication

- Fixed position dots (bottom-right)
- Current section highlighted in pink
- Click dot to jump to section
- No scroll progress bar (too heavy)

### Transitions

- No page transitions (instant snap)
- Content fades on section enter (subtle, 200ms)
- Charts animate on first view only
- Prefer `prefers-reduced-motion` settings

---

## Responsive Strategy

### Breakpoints

```css
/* Mobile-first approach */
@media (min-width: 768px) { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1440px) { /* Large desktop */ }
```

### Mobile Considerations

For viewports < 768px:
- Keep horizontal scroll (it works well on mobile)
- Reduce section padding (5vw instead of 10vw)
- Stack content vertically within sections
- Larger touch targets for progress dots
- Consider swipe hints on first load

### Accessibility

- All content accessible via keyboard
- ARIA landmarks for sections
- Screen reader announces section changes
- Reduced motion support
- High contrast mode compatible (black + pink on white)

---

## Performance Budget

| Metric | Target |
|--------|--------|
| First Contentful Paint | < 1.0s |
| Largest Contentful Paint | < 2.0s |
| Time to Interactive | < 2.5s |
| Total Bundle Size | < 150KB (gzip) |
| Per-section Render | < 100ms |

### Optimization Strategies

1. **Lazy load visualizations** - Only render when section is near viewport
2. **Preload adjacent sections** - Load next/prev section data
3. **Static content first** - Text renders before charts
4. **SVG over Canvas** - Better for our data volume (30 points)
5. **System fonts** - No web font download

---

## Migration Path

### Phase 1: Parallel Development
- Create `/horizontal` experimental route
- Build new components in `src/lib/components/v2/`
- Keep existing code functional

### Phase 2: Feature Parity
- Port all content to horizontal format
- Ensure all visualizations work
- Test across devices

### Phase 3: Switch
- Move horizontal to main route
- Archive vertical code
- Update documentation

### Phase 4: Cleanup
- Remove deprecated components
- Consolidate CSS
- Final performance audit
