<script lang="ts">
	type Props = {
		lyric: string;
		artist: string;
		track: string;
		highlightTerm?: string;
	};

	let { lyric, artist, track, highlightTerm }: Props = $props();

	// Highlight the Instagram-related term in the lyric
	function highlightText(text: string, term?: string): string {
		if (!term) return text;
		const regex = new RegExp(`(${term})`, 'gi');
		return text.replace(regex, '<span class="lyric-highlight">$1</span>');
	}
</script>

<div class="lyric-quote">
	<blockquote>
		{@html highlightText(lyric, highlightTerm)}
	</blockquote>
	<cite>
		{track} - {artist}
	</cite>
</div>

<style>
	.lyric-quote {
		position: relative;
		padding: var(--space-lg);
		margin: var(--space-lg) 0;
		background: linear-gradient(135deg, rgba(131, 58, 180, 0.1), rgba(225, 48, 108, 0.1));
		border-left: 4px solid var(--ig-pink);
		border-radius: 0 8px 8px 0;
	}

	.lyric-quote blockquote {
		font-size: 1.25rem;
		font-style: italic;
		color: var(--text-primary);
		margin-bottom: var(--space-sm);
		line-height: 1.5;
	}

	.lyric-quote cite {
		display: block;
		color: var(--text-muted);
		font-size: 0.875rem;
		font-style: normal;
	}

	:global(.lyric-highlight) {
		background: linear-gradient(135deg, var(--ig-purple), var(--ig-pink));
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		font-weight: 600;
	}
</style>
