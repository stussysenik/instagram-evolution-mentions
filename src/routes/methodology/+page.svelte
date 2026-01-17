<svelte:head>
	<title>Methodology - For The Gram</title>
</svelte:head>

<section class="methodology-page">
	<div class="prose">
		<h1>Methodology</h1>

		<h2>Data Collection</h2>
		<p>
			This project analyzed Instagram references in popular music from 2012 to 2024. We focused on
			tracks that mentioned Instagram or its common nicknames: "IG," "the gram," "insta," and
			compound terms like "Instagram model."
		</p>

		<h3>Search Terms</h3>
		<ul>
			<li><strong>instagram</strong> - Full platform name</li>
			<li><strong>ig</strong> - Common abbreviation</li>
			<li><strong>gram</strong> - "The gram" slang variant</li>
			<li><strong>insta</strong> - Shortened form</li>
			<li><strong>compound</strong> - Terms like "Instagram model," "Instagram famous"</li>
		</ul>

		<h2>Classification</h2>

		<h3>Genres</h3>
		<p>
			Tracks were classified by primary genre: hip-hop, pop, R&B, rock, country, electronic, and
			other. Many tracks span multiple genres, reflecting the increasingly blurred lines in modern
			music.
		</p>

		<h3>Sentiment Analysis</h3>
		<p>Each mention was categorized as:</p>
		<ul>
			<li>
				<strong>Positive</strong> - Celebratory, aspirational, or neutral-positive references
			</li>
			<li><strong>Negative</strong> - Critical, cynical, or cautionary mentions</li>
			<li><strong>Neutral</strong> - Descriptive or observational without clear sentiment</li>
		</ul>

		<h3>Themes</h3>
		<p>We identified seven primary themes in Instagram references:</p>
		<ul>
			<li><strong>Fame</strong> - Celebrity, recognition, and being seen</li>
			<li><strong>Dating</strong> - Relationships and romantic interactions</li>
			<li><strong>Flexing</strong> - Showing off wealth, success, or status</li>
			<li><strong>Criticism</strong> - Negative commentary on the platform or its users</li>
			<li><strong>Lifestyle</strong> - Daily life, experiences, and moments</li>
			<li><strong>Authenticity</strong> - Questions about realness and performance</li>
			<li><strong>Social Media</strong> - Meta-commentary on social platforms</li>
		</ul>

		<h2>Data Sources</h2>
		<p>Lyric data was sourced from:</p>
		<ul>
			<li>Genius.com API</li>
			<li>Manual verification of high-profile tracks</li>
			<li>Chart position data from Billboard</li>
		</ul>

		<h2>Limitations</h2>
		<p>
			This dataset represents a curated sample rather than an exhaustive catalog. We focused on
			tracks with chart success or cultural significance. Some mentions may be missed due to:
		</p>
		<ul>
			<li>Homonyms or unclear context (e.g., "IG" in non-Instagram contexts)</li>
			<li>Regional variations and slang evolution</li>
			<li>Tracks outside mainstream distribution channels</li>
		</ul>

		<h2>Tech Stack</h2>
		<p>This visualization was built with:</p>
		<ul>
			<li><strong>SvelteKit</strong> - Framework</li>
			<li><strong>D3.js</strong> - Data visualization</li>
			<li><strong>LayerCake</strong> - Svelte-specific charting layer</li>
			<li><strong>TypeScript</strong> - Type safety</li>
		</ul>

		<h2>About</h2>
		<p>
			This project is a data journalism piece exploring the cultural evolution of Instagram through
			the lens of popular music. It demonstrates how artists' relationship with the platform has
			shifted from celebration to critique, mirroring broader cultural conversations about social
			media's role in modern life.
		</p>

		<p>
			Inspired by <a href="https://pudding.cool" target="_blank" rel="noopener">The Pudding</a>'s
			visual essays and data-driven storytelling.
		</p>

		<div style="margin-top: var(--space-2xl); text-align: center;">
			<a href="/" class="back-link">← Back to Story</a>
		</div>
	</div>
</section>

<style>
	.methodology-page {
		min-height: 100vh;
		padding: var(--space-2xl) var(--space-md);
	}

	.methodology-page .prose {
		max-width: var(--max-width-prose);
		margin: 0 auto;
	}

	.methodology-page ul {
		margin-left: var(--space-lg);
		margin-bottom: var(--space-lg);
		color: var(--text-secondary);
	}

	.methodology-page li {
		margin-bottom: var(--space-sm);
	}

	.back-link {
		color: var(--ig-pink);
		font-size: 1rem;
		text-decoration: none;
		transition: color 0.2s ease;
	}

	.back-link:hover {
		color: var(--ig-orange);
	}
</style>
