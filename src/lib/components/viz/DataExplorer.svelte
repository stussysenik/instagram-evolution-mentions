<script lang="ts">
	import { filteredMentions, searchQuery, selectedGenres, selectedSentiments, selectedThemes, resetFilters } from '$lib/stores/data';
	import type { Genre, Sentiment, Theme } from '$lib/types';

	const genres: Genre[] = ['hip-hop', 'pop', 'r&b', 'rock', 'country', 'electronic', 'other'];
	const sentiments: Sentiment[] = ['positive', 'neutral', 'negative'];
	const themes: Theme[] = ['fame', 'dating', 'flexing', 'criticism', 'lifestyle', 'authenticity', 'social_media'];

	function toggleFilter<T>(store: any, value: T) {
		store.update((current: T[]) => {
			if (current.includes(value)) {
				return current.filter((v) => v !== value);
			} else {
				return [...current, value];
			}
		});
	}
</script>

<div class="explorer-container">
	<div class="controls">
		<div class="search-bar">
			<input
				type="text"
				placeholder="Search tracks, artists, or lyrics..."
				bind:value={$searchQuery}
			/>
			<button onclick={() => resetFilters()} class="reset-button">
				Reset Filters
			</button>
		</div>

		<div class="filter-section">
			<h4>Genre</h4>
			<div class="filter-pills">
				{#each genres as genre}
					<button
						class="pill"
						class:active={$selectedGenres.includes(genre)}
						onclick={() => toggleFilter(selectedGenres, genre)}
					>
						{genre}
					</button>
				{/each}
			</div>
		</div>

		<div class="filter-section">
			<h4>Sentiment</h4>
			<div class="filter-pills">
				{#each sentiments as sentiment}
					<button
						class="pill"
						class:active={$selectedSentiments.includes(sentiment)}
						onclick={() => toggleFilter(selectedSentiments, sentiment)}
					>
						{sentiment}
					</button>
				{/each}
			</div>
		</div>

		<div class="filter-section">
			<h4>Theme</h4>
			<div class="filter-pills">
				{#each themes as theme}
					<button
						class="pill"
						class:active={$selectedThemes.includes(theme)}
						onclick={() => toggleFilter(selectedThemes, theme)}
					>
						{theme}
					</button>
				{/each}
			</div>
		</div>
	</div>

	<div class="results">
		<p class="results-count">
			{$filteredMentions.length} {$filteredMentions.length === 1 ? 'result' : 'results'}
		</p>

		<div class="results-grid">
			{#each $filteredMentions as mention}
				<div class="result-card">
					<h3>{mention.track_name}</h3>
					<p class="artist">{mention.artist_name} ({mention.release_year})</p>
					<p class="lyric">"{mention.lyric_line}"</p>

					<div class="badges">
						{#each mention.genres as genre}
							<span class="badge genre">{genre}</span>
						{/each}
						<span class="badge sentiment sentiment-{mention.sentiment}">
							{mention.sentiment}
						</span>
						<span class="badge mention-type">{mention.mention_type}</span>
					</div>
				</div>
			{/each}
		</div>
	</div>
</div>

<style>
	.explorer-container {
		max-width: var(--max-width-wide);
		margin: 0 auto;
		padding: var(--space-xl) var(--space-lg);
	}

	.controls {
		margin-bottom: var(--space-xl);
		padding: var(--space-lg);
		background: var(--bg-secondary);
		border-radius: 12px;
	}

	.search-bar {
		display: flex;
		gap: var(--space-md);
		margin-bottom: var(--space-xl);
	}

	.search-bar input {
		flex: 1;
		padding: var(--space-md);
		background: var(--bg-tertiary);
		border: 1px solid var(--bg-tertiary);
		border-radius: 8px;
		color: var(--text-primary);
		font-size: 1rem;
	}

	.search-bar input:focus {
		outline: none;
		border-color: var(--ig-pink);
	}

	.reset-button {
		padding: var(--space-md) var(--space-lg);
		background: var(--bg-tertiary);
		border: 1px solid var(--bg-tertiary);
		border-radius: 8px;
		color: var(--text-secondary);
		font-size: 0.875rem;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.reset-button:hover {
		background: var(--ig-pink);
		color: var(--text-primary);
		border-color: var(--ig-pink);
	}

	.filter-section {
		margin-bottom: var(--space-lg);
	}

	.filter-section h4 {
		color: var(--text-secondary);
		font-size: 0.875rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		margin-bottom: var(--space-sm);
	}

	.filter-pills {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
	}

	.pill {
		padding: var(--space-xs) var(--space-md);
		background: var(--bg-tertiary);
		border: 1px solid var(--bg-tertiary);
		border-radius: 20px;
		font-size: 0.875rem;
		color: var(--text-secondary);
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.pill:hover,
	.pill.active {
		background: var(--ig-pink);
		color: var(--text-primary);
		border-color: var(--ig-pink);
	}

	.results-count {
		color: var(--text-muted);
		font-size: 0.875rem;
		margin-bottom: var(--space-md);
	}

	.results-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: var(--space-lg);
	}

	.result-card {
		background: var(--bg-secondary);
		border: 1px solid var(--bg-tertiary);
		border-radius: 12px;
		padding: var(--space-lg);
		transition: transform 0.2s ease, border-color 0.2s ease;
	}

	.result-card:hover {
		transform: translateY(-4px);
		border-color: var(--ig-purple);
	}

	.result-card h3 {
		font-size: 1rem;
		margin-bottom: var(--space-xs);
		color: var(--text-primary);
	}

	.result-card .artist {
		color: var(--text-muted);
		font-size: 0.875rem;
		margin-bottom: var(--space-md);
	}

	.result-card .lyric {
		font-style: italic;
		color: var(--text-secondary);
		border-left: 2px solid var(--ig-pink);
		padding-left: var(--space-md);
		margin-bottom: var(--space-md);
	}

	.badges {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
	}

	.badge {
		display: inline-block;
		padding: 2px 8px;
		background: var(--bg-tertiary);
		border-radius: 12px;
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.badge.genre {
		background: rgba(131, 58, 180, 0.2);
		color: var(--ig-purple);
	}

	.badge.mention-type {
		background: rgba(247, 119, 55, 0.2);
		color: var(--ig-orange);
	}

	.badge.sentiment-positive {
		background: rgba(74, 222, 128, 0.2);
		color: var(--sentiment-positive);
	}

	.badge.sentiment-negative {
		background: rgba(248, 113, 113, 0.2);
		color: var(--sentiment-negative);
	}

	.badge.sentiment-neutral {
		background: rgba(160, 160, 160, 0.2);
		color: var(--sentiment-neutral);
	}
</style>
