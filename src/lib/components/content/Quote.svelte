<script lang="ts">
	type Props = {
		lyric: string;
		artist: string;
		track: string;
		highlightTerm?: string;
	};

	let { lyric, artist, track, highlightTerm }: Props = $props();

	function highlightText(text: string, term?: string): string {
		if (!term) return text;

		const regex = new RegExp(`(${term})`, 'gi');
		return text.replace(regex, '<mark>$1</mark>');
	}

	let highlightedLyric = $derived(highlightText(lyric, highlightTerm));
</script>

<figure class="quote-container">
	<blockquote class="minimal-quote">
		{@html highlightedLyric}
	</blockquote>
	<figcaption class="quote-attribution">
		{artist} &mdash; "{track}"
	</figcaption>
</figure>

<style>
	.quote-container {
		text-align: center;
		padding: var(--space-xl) var(--space-lg);
	}
</style>
