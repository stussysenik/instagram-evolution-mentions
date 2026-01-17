<script lang="ts">
	import { onMount } from 'svelte';
	import { allMentions } from '$lib/stores/data';
	import HorizontalScroller from '$lib/components/layout/HorizontalScroller.svelte';
	import Section from '$lib/components/layout/Section.svelte';
	import ProgressDots from '$lib/components/layout/ProgressDots.svelte';
	import Title from '$lib/components/content/Title.svelte';
	import Quote from '$lib/components/content/Quote.svelte';
	import Prose from '$lib/components/content/Prose.svelte';
	import Timeline from '$lib/components/viz/Timeline.svelte';
	import StackedArea from '$lib/components/viz/StackedArea.svelte';
	import ForceBubbles from '$lib/components/viz/ForceBubbles.svelte';
	import SentimentRiver from '$lib/components/viz/SentimentRiver.svelte';

	let scroller: HorizontalScroller;
	let currentSection = $state(0);
	const totalSections = 10;

	const sectionLabels = [
		'Hero',
		'Timeline',
		'Lyric 1',
		'Genre Evolution',
		'Lyric 2',
		'Theme Clusters',
		'Lyric 3',
		'Sentiment',
		'Explore',
		'Methodology'
	];

	function handleSectionChange(index: number) {
		currentSection = index;
	}

	function navigateToSection(index: number) {
		scroller?.scrollToSection(index);
	}

	onMount(() => {
		// Touch/swipe support is handled by native scroll-snap
		// Keyboard navigation is handled by HorizontalScroller
	});
</script>

<svelte:head>
	<title>For The Gram - Horizontal Experience</title>
	<meta name="description" content="How Instagram transformed from a photo app to a cultural phenomenon—told through the lyrics that defined each era." />
</svelte:head>

<HorizontalScroller bind:this={scroller} onSectionChange={handleSectionChange}>
	<!-- Section 1: Hero -->
	<Section id="hero" direction="column" gap="lg">
		<Title level={1}>For The Gram</Title>
		<p class="minimal-subtitle">
			How Instagram transformed from a photo app<br />
			to a cultural phenomenon—told through lyrics.
		</p>
	</Section>

	<!-- Section 2: Timeline -->
	<Section id="timeline" direction="column" gap="md" background="light">
		<Title level={2}>The Rise</Title>
		<p class="minimal-subtitle">Every dot is a song mentioning Instagram</p>
		<div class="viz-fullwidth">
			<Timeline data={$allMentions} minimal />
		</div>
	</Section>

	<!-- Section 3: Lyric Moment 1 -->
	<Section id="lyric-1" direction="column">
		<Quote
			lyric="Started posting, now the whole team here"
			artist="Drake"
			track="Started From the Bottom"
			highlightTerm="posting"
		/>
	</Section>

	<!-- Section 4: Genre Evolution -->
	<Section id="genre" direction="column" gap="md" background="light">
		<Title level={2}>Genre Evolution</Title>
		<p class="minimal-subtitle">Hip-hop led, others followed</p>
		<div class="viz-fullwidth">
			<StackedArea data={$allMentions} minimal />
		</div>
	</Section>

	<!-- Section 5: Lyric Moment 2 -->
	<Section id="lyric-2" direction="column">
		<Quote
			lyric="You ain't even famous, you just doing it for the gram"
			artist="iLoveMakonnen ft. Drake"
			track="Tuesday"
			highlightTerm="gram"
		/>
	</Section>

	<!-- Section 6: Theme Clusters -->
	<Section id="themes" direction="column" gap="md" background="light">
		<Title level={2}>What They Sing About</Title>
		<p class="minimal-subtitle">Themes in Instagram mentions</p>
		<div class="viz-fullwidth">
			<ForceBubbles data={$allMentions} minimal />
		</div>
	</Section>

	<!-- Section 7: Lyric Moment 3 -->
	<Section id="lyric-3" direction="column">
		<Quote
			lyric="Living for the likes, dying for the comments"
			artist="Various Artists"
			track="The Modern Era"
			highlightTerm="likes"
		/>
	</Section>

	<!-- Section 8: Sentiment River -->
	<Section id="sentiment" direction="column" gap="md" background="light">
		<Title level={2}>The Tone Shift</Title>
		<p class="minimal-subtitle">From celebration to criticism</p>
		<div class="viz-fullwidth">
			<SentimentRiver data={$allMentions} minimal />
		</div>
	</Section>

	<!-- Section 9: Explore CTA -->
	<Section id="explore" direction="column" gap="xl">
		<Title level={2}>Dive Deeper</Title>
		<Prose align="center">
			<p>
				Explore every mention. Filter by genre, sentiment, and theme.
				<br />Discover how Instagram shaped a decade of music.
			</p>
		</Prose>
		<a href="/explore" class="minimal-cta">Explore the Full Dataset</a>
	</Section>

	<!-- Section 10: Methodology -->
	<Section id="methodology" direction="column" gap="lg" background="light">
		<Title level={2}>How We Built This</Title>
		<Prose align="center" size="sm">
			<p>
				<strong>Data sources:</strong> Genius API, Spotify API, Billboard charts
			</p>
			<p>
				<strong>Analysis:</strong> NLP sentiment analysis, manual theme tagging
			</p>
			<p>
				<strong>Visualization:</strong> D3.js, SvelteKit
			</p>
		</Prose>
		<a href="/methodology" class="minimal-cta">Read Full Methodology</a>
	</Section>
</HorizontalScroller>

<ProgressDots
	total={totalSections}
	current={currentSection}
	onNavigate={navigateToSection}
	labels={sectionLabels}
/>

<style>
	:global(body) {
		overflow: hidden;
	}

	.viz-fullwidth {
		width: 80vw;
		max-width: 1000px;
		height: 60vh;
	}
</style>
