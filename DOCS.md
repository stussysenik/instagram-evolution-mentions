# Technical Documentation

> Comprehensive guide to "For The Gram" - Architecture, APIs, and Implementation Details

## 📑 Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Data Schema](#data-schema)
3. [Store System](#store-system)
4. [Component API](#component-api)
5. [Visualization Details](#visualization-details)
6. [Styling System](#styling-system)
7. [Development Guide](#development-guide)
8. [Deployment](#deployment)
9. [Troubleshooting](#troubleshooting)

---

## Architecture Overview

### Tech Stack

```
┌─────────────────────────────────────────┐
│           Application Layer             │
│  SvelteKit 2 + Svelte 5 (Runes API)    │
└──────────────┬──────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│         Component Layers                │
│  ┌──────────────────────────────────┐  │
│  │  Routes (Pages)                  │  │
│  └──────────────┬───────────────────┘  │
│                 │                       │
│  ┌──────────────┴───────────────────┐  │
│  │  UI Components                   │  │
│  │  (LyricQuote, Tooltip)          │  │
│  └──────────────┬───────────────────┘  │
│                 │                       │
│  ┌──────────────┴───────────────────┐  │
│  │  Visualizations (D3.js)         │  │
│  │  (Timeline, Bubbles, etc.)      │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│          Data Layer                     │
│  Svelte Stores + TypeScript Types      │
└──────────────┬──────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│        Static Data                      │
│  mentions.json (30+ entries)            │
└─────────────────────────────────────────┘
```

### Directory Structure

```
instagram-evolution-mentions/
├── src/
│   ├── data/
│   │   └── mentions.json              # Dataset (30+ Instagram mentions)
│   ├── lib/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── LyricQuote.svelte  # Lyric display component
│   │   │   │   └── Tooltip.svelte     # Interactive tooltip
│   │   │   ├── scrolly/
│   │   │   │   ├── Scroller.svelte    # Scroll tracking container
│   │   │   │   └── Step.svelte        # Individual scroll step
│   │   │   └── viz/
│   │   │       ├── Timeline.svelte    # Dot timeline visualization
│   │   │       ├── StackedArea.svelte # Genre growth chart
│   │   │       ├── ForceBubbles.svelte# Theme bubble chart
│   │   │       ├── SentimentRiver.svelte # Sentiment streamgraph
│   │   │       └── DataExplorer.svelte   # Interactive filter UI
│   │   ├── stores/
│   │   │   └── data.ts                # Svelte stores for state
│   │   └── types.ts                   # TypeScript type definitions
│   ├── routes/
│   │   ├── +layout.svelte             # App shell with navigation
│   │   ├── +page.svelte               # Main story page
│   │   ├── explore/
│   │   │   └── +page.svelte           # Data explorer page
│   │   └── methodology/
│   │       └── +page.svelte           # Methodology page
│   ├── app.css                        # Global styles
│   ├── app.html                       # HTML template
│   └── app.d.ts                       # TypeScript declarations
├── static/                            # Static assets
├── bunfig.toml                        # Bun configuration
├── bun.lockb                          # Bun lockfile
├── package.json                       # Dependencies
├── svelte.config.js                   # SvelteKit config
├── tsconfig.json                      # TypeScript config
├── vite.config.ts                     # Vite config
├── README.md                          # Quick start guide
├── PROGRESS.md                        # Development timeline
└── DOCS.md                            # This file
```

---

## Data Schema

### TypeScript Types

#### InstagramMention

```typescript
export interface InstagramMention {
  id: string;                      // Unique identifier (e.g., "m001")
  track_name: string;               // Song title
  artist_name: string;              // Artist name
  release_date: string;             // ISO date string
  release_year: number;             // Year as number for filtering
  genres: Genre[];                  // Array of genre tags

  mention_type: MentionType;        // How Instagram was referenced
  matched_term: string;             // Exact term found in lyrics
  lyric_line: string;               // The specific line with mention
  lyric_context: string;            // Surrounding lyrics for context

  sentiment: Sentiment;             // Positive/Neutral/Negative
  themes: Theme[];                  // Array of theme tags

  // Optional metadata
  spotify_id?: string;              // Spotify track ID
  genius_url?: string;              // Genius lyrics URL
  chart_peak?: number;              // Billboard chart peak position
}
```

#### Enums

```typescript
export type MentionType =
  | 'instagram'    // Full "Instagram"
  | 'ig'           // Abbreviation
  | 'gram'         // "The gram" slang
  | 'insta'        // Shortened form
  | 'compound';    // "Instagram model", etc.

export type Sentiment =
  | 'positive'     // Celebratory, aspirational
  | 'negative'     // Critical, cynical
  | 'neutral';     // Observational

export type Theme =
  | 'fame'         // Celebrity, recognition
  | 'dating'       // Relationships
  | 'flexing'      // Showing off wealth/success
  | 'criticism'    // Negative commentary
  | 'lifestyle'    // Daily life, experiences
  | 'authenticity' // Questions about realness
  | 'social_media';// Meta-commentary

export type Genre =
  | 'hip-hop'
  | 'pop'
  | 'r&b'
  | 'rock'
  | 'country'
  | 'electronic'
  | 'other';
```

#### Supporting Types

```typescript
export interface YearlySummary {
  year: number;
  total_mentions: number;
  by_genre: Record<Genre, number>;
  by_sentiment: Record<Sentiment, number>;
  by_theme: Record<Theme, number>;
  top_tracks: Pick<InstagramMention, 'track_name' | 'artist_name' | 'lyric_line'>[];
}

export interface ThemeCluster {
  theme: Theme;
  count: number;
  examples: Pick<InstagramMention, 'track_name' | 'artist_name' | 'lyric_line'>[];
  related_themes: Theme[];
}

export interface ChapterData {
  id: string;
  title: string;
  subtitle: string;
  yearRange: [number, number];
  keyStats: {
    label: string;
    value: string | number;
  }[];
  highlights: InstagramMention[];
}
```

---

## Store System

### Architecture

The app uses Svelte 5's reactive stores for state management:

```typescript
// Writable stores (user-controlled filters)
export const searchQuery = writable('');
export const selectedGenres = writable<Genre[]>([]);
export const selectedSentiments = writable<Sentiment[]>([]);
export const selectedThemes = writable<Theme[]>([]);
export const selectedMentionTypes = writable<MentionType[]>([]);
export const yearRange = writable<[number, number]>([2012, 2024]);

// Immutable data store
export const allMentions = writable<InstagramMention[]>(mentionsData);

// Derived store (automatically filtered)
export const filteredMentions = derived(
  [allMentions, searchQuery, selectedGenres, /* ... */],
  ([$allMentions, $searchQuery, $selectedGenres, /* ... */]) => {
    return $allMentions.filter(mention => {
      // Complex filtering logic
    });
  }
);

// Derived statistics
export const stats = derived(filteredMentions, ($filteredMentions) => {
  // Calculate summary statistics
});
```

### Store Usage

#### Reading Store Values

```svelte
<script lang="ts">
  import { filteredMentions, stats } from '$lib/stores/data';
</script>

<p>Showing {$filteredMentions.length} mentions</p>
<p>Total by genre: {$stats.byGenre['hip-hop']}</p>
```

#### Updating Store Values

```svelte
<script lang="ts">
  import { searchQuery, selectedGenres } from '$lib/stores/data';

  function handleSearch(query: string) {
    searchQuery.set(query);
  }

  function toggleGenre(genre: Genre) {
    selectedGenres.update(current => {
      if (current.includes(genre)) {
        return current.filter(g => g !== genre);
      }
      return [...current, genre];
    });
  }
</script>
```

#### Reset Filters

```typescript
export function resetFilters() {
  searchQuery.set('');
  selectedGenres.set([]);
  selectedSentiments.set([]);
  selectedThemes.set([]);
  selectedMentionTypes.set([]);
  yearRange.set([2012, 2024]);
}
```

---

## Component API

### UI Components

#### LyricQuote

Displays a lyric with highlighted Instagram mention and attribution.

**Props:**
```typescript
type Props = {
  lyric: string;           // The lyric text to display
  artist: string;          // Artist name
  track: string;           // Track title
  highlightTerm?: string;  // Term to highlight (optional)
};
```

**Usage:**
```svelte
<LyricQuote
  lyric="Then I got Instagram, now they say I'm flexin'"
  artist="Drake"
  track="Started From the Bottom"
  highlightTerm="Instagram"
/>
```

**Styling:**
- Instagram gradient on highlighted terms
- Italic lyric text
- Subtle background gradient
- Pink left border accent

#### Tooltip

Interactive tooltip for visualizations.

**Props:**
```typescript
type Props = {
  x: number;               // X position (px)
  y: number;               // Y position (px)
  visible: boolean;        // Show/hide
  data?: {
    track?: string;
    artist?: string;
    year?: number;
    lyric?: string;
    genre?: string;
    sentiment?: string;
    count?: number;
    label?: string;
    value?: string | number;
  };
};
```

**Usage:**
```svelte
<Tooltip
  x={tooltipX}
  y={tooltipY}
  visible={tooltipVisible}
  data={{
    track: "The Box",
    artist: "Roddy Ricch",
    year: 2019,
    sentiment: "negative"
  }}
/>
```

### Scrollytelling Components

#### Scroller

Container that tracks scroll position and triggers callbacks.

**Props:**
```typescript
type Props = {
  children?: any;
  onStepEnter?: (index: number) => void;
  onStepExit?: (index: number) => void;
};
```

**Usage:**
```svelte
<Scroller onStepEnter={handleStepEnter}>
  <Step index={0}>Content 1</Step>
  <Step index={1}>Content 2</Step>
</Scroller>
```

**Configuration:**
- Threshold: 50% visibility
- Root margin: `-20% 0px -20% 0px`

#### Step

Individual scroll step with content card.

**Props:**
```typescript
type Props = {
  index: number;           // Step index for tracking
  children?: any;          // Step content
};
```

---

## Visualization Details

### Timeline

**File:** `src/lib/components/viz/Timeline.svelte`

#### Features
- Scatter plot with jitter for overlapping points
- Interactive tooltips on hover
- Year-based highlighting
- Smooth transitions

#### D3 Scales
```typescript
const xScale = d3.scaleLinear()
  .domain([2012, 2024])
  .range([0, innerWidth]);

const yScale = d3.scaleLinear()
  .domain([0, data.length])
  .range([innerHeight, 0]);
```

#### Rendering Logic
```typescript
g.selectAll('circle')
  .data(data)
  .join('circle')
  .attr('cx', (d) => xScale(d.release_year))
  .attr('cy', (d, i) => yScale(i) + jitter())
  .attr('r', 6)
  .attr('fill', (d) => highlightYear && d.release_year === highlightYear
    ? 'var(--ig-pink)'
    : 'var(--ig-purple)'
  );
```

### StackedArea

**File:** `src/lib/components/viz/StackedArea.svelte`

#### Features
- Stacked area chart showing genre distribution
- Smooth curves with monotoneX interpolation
- Color-coded genres
- Interactive legend

#### D3 Layout
```typescript
const stack = d3.stack<any>()
  .keys(['hip-hop', 'pop', 'r&b', 'rock', 'country', 'electronic', 'other']);

const series = stack(chartData);

const area = d3.area<any>()
  .x((d) => xScale(d.data.year))
  .y0((d) => yScale(d[0]))
  .y1((d) => yScale(d[1]))
  .curve(d3.curveMonotoneX);
```

### ForceBubbles

**File:** `src/lib/components/viz/ForceBubbles.svelte`

#### Features
- Force-directed layout for theme clustering
- Bubble size based on mention count
- Interactive hover effects
- Text labels sized dynamically

#### D3 Forces
```typescript
const simulation = d3.forceSimulation(nodes)
  .force('charge', d3.forceManyBody().strength(50))
  .force('center', d3.forceCenter(width / 2, height / 2))
  .force('collision', d3.forceCollide()
    .radius((d: any) => Math.sqrt(d.count) * 10 + 5)
  );
```

#### Node Sizing
```typescript
.attr('r', (d) => Math.sqrt(d.count) * 10)  // Radius based on sqrt(count)
```

### SentimentRiver

**File:** `src/lib/components/viz/SentimentRiver.svelte`

#### Features
- Streamgraph with wiggle offset
- Three sentiment layers
- Smooth basis curves
- Centered axis

#### D3 Streamgraph
```typescript
const stack = d3.stack<any>()
  .keys(['positive', 'neutral', 'negative'])
  .offset(d3.stackOffsetWiggle);  // Centered baseline

const area = d3.area<any>()
  .x((d) => xScale(d.data.year))
  .y0((d) => yScale(d[0]))
  .y1((d) => yScale(d[1]))
  .curve(d3.curveBasis);  // Smooth curves
```

---

## Styling System

### CSS Architecture

#### Variables (Design Tokens)

```css
:root {
  /* Instagram gradient colors */
  --ig-purple: #833AB4;
  --ig-pink: #E1306C;
  --ig-orange: #F77737;
  --ig-yellow: #FCAF45;

  /* Neutral palette */
  --bg-primary: #0a0a0a;
  --bg-secondary: #141414;
  --bg-tertiary: #1f1f1f;
  --text-primary: #ffffff;
  --text-secondary: #a0a0a0;
  --text-muted: #666666;

  /* Chart colors by genre */
  --color-hiphop: #E1306C;
  --color-pop: #833AB4;
  --color-rnb: #F77737;
  --color-rock: #5851DB;
  --color-country: #FCAF45;
  --color-other: #666666;

  /* Sentiment colors */
  --sentiment-positive: #4ade80;
  --sentiment-negative: #f87171;
  --sentiment-neutral: #a0a0a0;

  /* Spacing scale */
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 2rem;
  --space-xl: 4rem;
  --space-2xl: 8rem;

  /* Typography */
  --font-sans: 'Inter', sans-serif;
  --font-display: 'Playfair Display', serif;

  /* Layout */
  --max-width-prose: 680px;
  --max-width-wide: 1200px;
}
```

#### Typography Scale

```css
/* Display (Hero titles) */
h1 {
  font-size: clamp(2.5rem, 8vw, 4.5rem);
  font-family: var(--font-display);
  background: linear-gradient(135deg,
    var(--ig-purple),
    var(--ig-pink),
    var(--ig-orange)
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Section headers */
h2 {
  font-size: clamp(1.75rem, 5vw, 2.5rem);
  font-family: var(--font-display);
}

/* Body text */
body {
  font-family: var(--font-sans);
  font-size: 18px;
  line-height: 1.6;
}
```

#### Utility Classes

```css
/* Prose container */
.prose {
  max-width: var(--max-width-prose);
  margin: 0 auto;
  padding: 0 var(--space-md);
}

/* Stat callout */
.stat-callout {
  font-family: var(--font-display);
  font-size: clamp(3rem, 10vw, 6rem);
  background: linear-gradient(135deg,
    var(--ig-purple),
    var(--ig-pink),
    var(--ig-orange)
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Fade in animation */
.fade-in {
  animation: fadeIn 0.6s ease-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

## Development Guide

### Setup

```bash
# Clone repository
git clone <repo-url>
cd instagram-evolution-mentions

# Install dependencies
bun install

# Start dev server
bun run dev
```

### Development Workflow

1. **Local Development**
   ```bash
   bun run dev
   ```
   - Hot module reloading enabled
   - TypeScript checking in editor
   - Visit http://localhost:5173

2. **Type Checking**
   ```bash
   bun run check
   ```
   - Validates TypeScript and Svelte syntax
   - Reports type errors

3. **Building**
   ```bash
   bun run build
   ```
   - Optimizes for production
   - Outputs to `.svelte-kit/output`

4. **Preview Build**
   ```bash
   bun run preview
   ```
   - Test production build locally

### Adding New Mentions

1. Open `src/data/mentions.json`
2. Add new entry following schema:

```json
{
  "id": "m031",
  "track_name": "Track Name",
  "artist_name": "Artist Name",
  "release_date": "2024-01-15",
  "release_year": 2024,
  "genres": ["hip-hop"],
  "mention_type": "instagram",
  "matched_term": "Instagram",
  "lyric_line": "The specific line with Instagram",
  "lyric_context": "More context around the lyric",
  "sentiment": "positive",
  "themes": ["flexing", "fame"]
}
```

3. Store automatically updates via reactive dependencies

### Creating New Visualizations

1. Create component in `src/lib/components/viz/`
2. Import D3 and types:

```svelte
<script lang="ts">
  import { onMount } from 'svelte';
  import * as d3 from 'd3';
  import type { InstagramMention } from '$lib/types';

  type Props = {
    data: InstagramMention[];
  };

  let { data }: Props = $props();
  let svg: SVGSVGElement;

  onMount(() => {
    drawChart();
  });

  $effect(() => {
    if (data) {
      drawChart();
    }
  });

  function drawChart() {
    // D3 rendering logic
  }
</script>

<svg bind:this={svg} width={800} height={400}></svg>
```

3. Use in routes or other components

### Debugging

#### Enable Svelte DevTools
```bash
# Install Chrome extension
# Visit chrome://extensions
# Enable "Svelte DevTools"
```

#### Console Logging Stores
```svelte
<script>
  import { filteredMentions } from '$lib/stores/data';

  $effect(() => {
    console.log('Filtered mentions:', $filteredMentions);
  });
</script>
```

#### D3 Debugging
```typescript
function drawChart() {
  const g = d3.select(svg);

  // Log selections
  console.log('Circles:', g.selectAll('circle').size());

  // Inspect data binding
  g.selectAll('circle').each(function(d, i) {
    console.log(`Node ${i}:`, d);
  });
}
```

---

## Deployment

### Vercel (Recommended)

1. **Install Vercel adapter:**
   ```bash
   bun add -D @sveltejs/adapter-vercel
   ```

2. **Update `svelte.config.js`:**
   ```javascript
   import adapter from '@sveltejs/adapter-vercel';

   export default {
     kit: {
       adapter: adapter({
         runtime: 'nodejs20'
       })
     }
   };
   ```

3. **Deploy:**
   ```bash
   vercel deploy
   ```

### Netlify

1. **Install Netlify adapter:**
   ```bash
   bun add -D @sveltejs/adapter-netlify
   ```

2. **Update config:**
   ```javascript
   import adapter from '@sveltejs/adapter-netlify';
   ```

3. **Deploy via CLI or Git integration**

### Static Export

1. **Install static adapter:**
   ```bash
   bun add -D @sveltejs/adapter-static
   ```

2. **Update config:**
   ```javascript
   import adapter from '@sveltejs/adapter-static';
   ```

3. **Build:**
   ```bash
   bun run build
   # Output in `build/` directory
   ```

---

## Troubleshooting

### Common Issues

#### 1. "Cannot find module 'd3'"

**Solution:**
```bash
bun add d3
bun add -D @types/d3
```

#### 2. "Slot element deprecated" warning

**Solution:** Migrate from `<slot>` to `{@render children()}`:
```svelte
<!-- Before -->
<slot />

<!-- After -->
<script>
  let { children } = $props();
</script>
{@render children()}
```

#### 3. Build fails with adapter error

**Solution:** Use auto adapter for development:
```javascript
import adapter from '@sveltejs/adapter-auto';
```

#### 4. Store updates not reactive

**Solution:** Ensure store is prefixed with `$`:
```svelte
<!-- Wrong -->
<p>{filteredMentions.length}</p>

<!-- Correct -->
<p>{$filteredMentions.length}</p>
```

#### 5. D3 selections not updating

**Solution:** Clear previous renders:
```typescript
function drawChart() {
  const container = d3.select(svg);
  container.selectAll('*').remove();  // Clear first

  // Then render new content
}
```

#### 6. TypeScript errors in D3 callbacks

**Solution:** Add explicit types:
```typescript
.attr('cx', (d: InstagramMention) => xScale(d.release_year))
```

### Performance Issues

#### Large Dataset Rendering

**Problem:** Slow rendering with many data points

**Solution:**
1. Implement virtualization
2. Limit initial render
3. Use `requestAnimationFrame` for animations

```typescript
function renderLargeDataset(data: InstagramMention[]) {
  const CHUNK_SIZE = 50;
  let index = 0;

  function renderChunk() {
    const chunk = data.slice(index, index + CHUNK_SIZE);
    // Render chunk

    index += CHUNK_SIZE;
    if (index < data.length) {
      requestAnimationFrame(renderChunk);
    }
  }

  renderChunk();
}
```

#### Force Simulation Performance

**Problem:** Force simulation runs slowly

**Solution:** Limit iterations and optimize forces:
```typescript
const simulation = d3.forceSimulation(nodes)
  .force('charge', d3.forceManyBody().strength(50))
  .force('center', d3.forceCenter(w / 2, h / 2))
  .force('collision', d3.forceCollide().radius(r))
  .alphaDecay(0.05)  // Faster convergence
  .stop();           // Manual control

// Run limited ticks
for (let i = 0; i < 300; i++) {
  simulation.tick();
}
```

### Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| CSS Variables | 49+ | 31+ | 9.1+ | 15+ |
| IntersectionObserver | 51+ | 55+ | 12.1+ | 15+ |
| D3.js v7 | 90+ | 88+ | 14+ | 90+ |
| Svelte 5 | 90+ | 88+ | 14+ | 90+ |

---

## API Reference

### Stores

#### `allMentions`
```typescript
writable<InstagramMention[]>
```
Immutable dataset of all mentions.

#### `filteredMentions`
```typescript
derived<InstagramMention[]>
```
Mentions filtered by current search and filter settings.

#### `stats`
```typescript
derived<{
  totalMentions: number;
  byYear: Record<number, number>;
  byGenre: Record<Genre, number>;
  bySentiment: Record<Sentiment, number>;
  byTheme: Record<Theme, number>;
  byMentionType: Record<MentionType, number>;
}>
```
Aggregate statistics for filtered data.

#### `searchQuery`
```typescript
writable<string>
```
Current search text.

#### `selectedGenres`
```typescript
writable<Genre[]>
```
Active genre filters.

#### `selectedSentiments`
```typescript
writable<Sentiment[]>
```
Active sentiment filters.

#### `selectedThemes`
```typescript
writable<Theme[]>
```
Active theme filters.

#### `yearRange`
```typescript
writable<[number, number]>
```
Min and max year filter.

### Functions

#### `resetFilters()`
```typescript
function resetFilters(): void
```
Clears all active filters and search.

---

## Testing

### Unit Tests (Future)

```bash
# Install Vitest
bun add -D vitest

# Run tests
bun run test
```

Example test:
```typescript
import { describe, it, expect } from 'vitest';
import { get } from 'svelte/store';
import { filteredMentions, searchQuery } from '$lib/stores/data';

describe('Data Store', () => {
  it('filters by search query', () => {
    searchQuery.set('Drake');
    const results = get(filteredMentions);
    expect(results.every(m => m.artist_name.includes('Drake'))).toBe(true);
  });
});
```

### E2E Tests (Future)

```bash
# Install Playwright
bun add -D @playwright/test

# Run tests
bun run test:e2e
```

Example test:
```typescript
import { test, expect } from '@playwright/test';

test('scrollytelling updates visualization', async ({ page }) => {
  await page.goto('/');

  // Scroll to step 2
  await page.evaluate(() => {
    window.scrollTo(0, window.innerHeight * 2);
  });

  // Check visualization updated
  const viz = await page.locator('.scrolly-graphic');
  await expect(viz).toBeVisible();
});
```

---

## Resources

### Documentation
- [SvelteKit Docs](https://kit.svelte.dev/docs)
- [Svelte 5 Runes](https://svelte.dev/docs/svelte/v5-migration-guide)
- [D3.js API Reference](https://d3js.org/api)
- [Bun Documentation](https://bun.sh/docs)

### Tools
- [Svelte DevTools](https://chrome.google.com/webstore/detail/svelte-devtools)
- [D3 Graph Gallery](https://d3-graph-gallery.com/)
- [CSS Gradient Generator](https://cssgradient.io/)

### Inspiration
- [The Pudding](https://pudding.cool/) - Data journalism
- [Observable](https://observablehq.com/) - D3 notebooks
- [Scrollama.js](https://github.com/russellgoldenberg/scrollama) - Scrollytelling

---

**Documentation Version:** 1.0.0
**Last Updated:** January 17, 2026
