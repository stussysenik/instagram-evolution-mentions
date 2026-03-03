# For The Gram 📸

> How Instagram transformed from a photo app to a cultural phenomenon—told through the lyrics that defined each era.

[![Built with SvelteKit](https://img.shields.io/badge/Built%20with-SvelteKit-FF3E00?style=flat&logo=svelte)](https://kit.svelte.dev/)
[![Powered by Bun](https://img.shields.io/badge/Powered%20by-Bun-000000?style=flat&logo=bun)](https://bun.sh/)
[![Visualized with D3](https://img.shields.io/badge/Visualized%20with-D3.js-F9A03C?style=flat&logo=d3.js)](https://d3js.org/)

## ✨ New: Horizontal Scroll Experience

Visit `/horizontal` for a **cinematic horizontal scroll storytelling** experience:

- **Drag-to-scroll** - Click and drag anywhere to navigate
- **Keyboard navigation** - Use arrow keys, Home/End to jump between sections
- **Progress indicators** - Subtle dots show your position in the story
- **Minimal design** - Light theme with viewport-scaled typography

## 🚀 Quick Start (5 Minutes)

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build
```

Visit `http://localhost:5173` and scroll through the story!

## 📊 What This Is

An **interactive data journalism piece** exploring Instagram's cultural evolution through music lyrics (2012-2024):

- **30+ curated mentions** from Drake, Beyoncé, Kendrick Lamar, Doja Cat, and more
- **Scrollytelling visualization** with D3.js charts
- **Interactive data explorer** to filter by genre, sentiment, and theme
- **Beautiful Instagram-gradient design** inspired by The Pudding

## 🎯 Key Features

| Feature | Description |
|---------|-------------|
| 📖 Story Mode | Vertical scroll-triggered narrative with 6 chapters |
| ↔️ Horizontal Mode | Cinematic horizontal scroll with drag and keyboard nav |
| 🔍 Explorer | Filter & search 30+ mentions by multiple criteria |
| 📈 Visualizations | Timeline, stacked area, force bubbles, sentiment river |
| 📱 Responsive | Works beautifully on all screen sizes |
| ⚡ Fast | Built with SvelteKit 2 + Bun runtime |

## 📁 Project Structure

```
src/
├── data/
│   └── mentions.json          # Curated Instagram mentions dataset
├── lib/
│   ├── components/
│   │   ├── content/          # Title, Quote, Prose (minimal typography)
│   │   ├── layout/           # HorizontalScroller, Section, ProgressDots
│   │   ├── scrolly/          # Scroller, Step (vertical scrollytelling)
│   │   ├── ui/               # LyricQuote, Tooltip
│   │   └── viz/              # Timeline, StackedArea, ForceBubbles, etc.
│   ├── stores/
│   │   └── data.ts           # Svelte stores for filtering
│   └── types.ts              # TypeScript definitions
└── routes/
    ├── +layout.svelte        # App shell with navigation
    ├── +page.svelte          # Main vertical scrollytelling story
    ├── horizontal/           # Horizontal scroll experience
    ├── explore/              # Interactive data explorer
    └── methodology/          # About & methodology
```

## 🎨 Tech Stack

- **Framework:** SvelteKit 2 (with Svelte 5 runes)
- **Runtime:** Bun
- **Visualization:** D3.js v7
- **Language:** TypeScript
- **Styling:** CSS Variables + minimal light theme (viewport-scaled typography)

## 📖 Documentation

- **[README.md](./README.md)** ← You are here (5-minute overview)
- **[PROGRESS.md](./PROGRESS.md)** - Development progress & implementation notes
- **[DOCS.md](./DOCS.md)** - Comprehensive technical documentation

## 🎯 Use Cases

- **Data journalism** - Tell stories with scrollytelling
- **Music analysis** - Track cultural trends through lyrics
- **D3 + Svelte** - Learn modern visualization techniques
- **Portfolio piece** - Showcase interactive storytelling skills

## 🌟 Highlights

### Timeline Visualization
Sparse dots showing Instagram mentions from 2012-2024, with interactive tooltips.

### Genre Growth
Stacked area chart revealing how hip-hop dominated early mentions, then spread across pop, R&B, and beyond.

### Theme Clusters
Force-directed bubble chart clustering mentions by theme: fame, dating, flexing, criticism, authenticity.

### Sentiment River
Streamgraph showing the evolution from celebratory to critical Instagram references.

## 🔧 Available Commands

```bash
# Development
bun run dev          # Start dev server
bun run build        # Build for production
bun run preview      # Preview production build
bun run check        # TypeScript/Svelte type check
```

## 📊 Data Overview

- **Years Covered:** 2012-2024
- **Total Mentions:** 30+
- **Genres:** Hip-hop, Pop, R&B, Rock, Country, Electronic
- **Themes:** Fame, Dating, Flexing, Criticism, Lifestyle, Authenticity, Social Media
- **Sentiment:** Positive, Neutral, Negative

## 🤝 Contributing

This is a portfolio project, but feel free to:
- Fork it for your own data stories
- Use the visualization components
- Learn from the scrollytelling implementation

## 📝 License

MIT - See LICENSE file for details

## 🙏 Inspiration

Built with inspiration from [The Pudding](https://pudding.cool/)'s visual essays and data-driven storytelling approach.

---

**Built with ❤️ using SvelteKit, D3.js, and Bun**

## Documentation & Proof
- Project narrative: [docs/PROJECT_NARRATIVE.md](docs/PROJECT_NARRATIVE.md)
- CI guard: [.github/workflows/documentation-proof.yml](.github/workflows/documentation-proof.yml)
- This project documentation emphasizes user journey, design methodology, progress, tech stack, key concepts, and implementation evidence.
