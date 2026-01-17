# Tasks: Horizontal Scroll Storytelling Redesign

## Phase 1: Foundation

- [ ] **1.1** Create new CSS design system variables in `src/app.css`
  - Strip all box-based styles (backgrounds, borders, shadows)
  - Add minimal color palette (white, black, grays, single accent)
  - Add viewport-based typography scale
  - Add spacing utilities
  - **Verify:** CSS variables load without errors, no visual regressions

- [ ] **1.2** Create `HorizontalScroller.svelte` layout component
  - Flex container with `overflow-x: auto`
  - CSS `scroll-snap-type: x mandatory`
  - Hidden scrollbar styling
  - Intersection Observer for section tracking
  - **Verify:** Component renders, horizontal scroll works

- [ ] **1.3** Create `Section.svelte` component
  - Full viewport sizing (100vw × 100vh)
  - `scroll-snap-align: start`
  - Configurable alignment (start, center, end)
  - **Verify:** Sections snap correctly on scroll

- [ ] **1.4** Create `ProgressDots.svelte` navigation component
  - Fixed position (bottom-right)
  - Current section highlight
  - Click-to-navigate functionality
  - **Verify:** Dots reflect current section, clicking navigates

## Phase 2: Content Components

- [ ] **2.1** Create minimal `Quote.svelte` component
  - Large italic text styling
  - Term highlighting with underline accent
  - Artist/track attribution
  - No backgrounds or borders
  - **Verify:** Quotes render with proper highlighting

- [ ] **2.2** Create `Title.svelte` component
  - Viewport-scaled typography
  - Single accent color
  - Minimal margins
  - **Verify:** Titles scale appropriately across viewports

- [ ] **2.3** Create `Prose.svelte` component
  - Body text styling
  - Max-width constraint
  - Proper line-height for readability
  - **Verify:** Text blocks render cleanly

## Phase 3: Visualization Restyling

- [ ] **3.1** Restyle `Timeline.svelte` for minimal aesthetic
  - Remove tooltip box styling (use floating labels)
  - Simplify axis styling
  - Use accent color sparingly
  - **Verify:** Timeline renders with minimal chrome

- [ ] **3.2** Restyle `StackedArea.svelte`
  - Clean chart colors from design system
  - Minimal axis lines
  - No background fills
  - **Verify:** Chart renders with clean aesthetic

- [ ] **3.3** Restyle `ForceBubbles.svelte`
  - Simplified bubble styling
  - Text labels without backgrounds
  - Accent color for highlights only
  - **Verify:** Bubbles render and animate cleanly

- [ ] **3.4** Restyle `SentimentRiver.svelte`
  - Streamlined color palette
  - Minimal legend styling
  - Remove heavy shadows
  - **Verify:** Streamgraph renders cleanly

## Phase 4: Route Integration

- [ ] **4.1** Create `/horizontal` experimental route
  - New `+page.svelte` using HorizontalScroller
  - Port all 10 sections from design spec
  - Integrate visualizations with lazy loading
  - **Verify:** Route loads, all sections render

- [ ] **4.2** Wire up section navigation
  - Connect ProgressDots to HorizontalScroller
  - Add keyboard navigation (arrow keys)
  - Test touch/swipe on mobile
  - **Verify:** All navigation methods work

- [ ] **4.3** Add content fade animations
  - Subtle entry animations on section enter
  - Respect `prefers-reduced-motion`
  - **Verify:** Animations work, respect user preferences

## Phase 5: Polish & Accessibility

- [ ] **5.1** Add ARIA landmarks and roles
  - Section landmarks
  - Navigation labels
  - Screen reader announcements
  - **Verify:** Screen reader navigates correctly

- [ ] **5.2** Implement keyboard navigation
  - Arrow keys for section navigation
  - Home/End for first/last
  - Tab for interactive elements
  - **Verify:** Full keyboard accessibility

- [ ] **5.3** Mobile optimization
  - Reduce padding for small viewports
  - Larger touch targets for dots
  - Test swipe gestures
  - **Verify:** Works on mobile devices

## Phase 6: Switchover

- [ ] **6.1** Performance audit
  - Check LCP < 2.0s
  - Check FCP < 1.0s
  - Verify bundle size < 150KB gzip
  - **Verify:** Meets performance budget

- [ ] **6.2** Move horizontal to main route
  - Replace `src/routes/+page.svelte` content
  - Update navigation if needed
  - **Verify:** Main route shows horizontal experience

- [ ] **6.3** Archive old components
  - Move deprecated components to `src/lib/components/deprecated/`
  - Remove from active imports
  - **Verify:** Build succeeds without old components

- [ ] **6.4** Update documentation
  - Update README with new architecture
  - Document new component system
  - **Verify:** Docs reflect current state
