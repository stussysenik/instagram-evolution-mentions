<script lang="ts">
	import { allMentions } from '$lib/stores/data';
	import Scroller from '$lib/components/scrolly/Scroller.svelte';
	import Step from '$lib/components/scrolly/Step.svelte';
	import Timeline from '$lib/components/viz/Timeline.svelte';
	import StackedArea from '$lib/components/viz/StackedArea.svelte';
	import ForceBubbles from '$lib/components/viz/ForceBubbles.svelte';
	import SentimentRiver from '$lib/components/viz/SentimentRiver.svelte';
	import LyricQuote from '$lib/components/ui/LyricQuote.svelte';

	let currentStep = $state(0);
	let currentViz = $state('timeline');
	let highlightYear = $state<number | undefined>(undefined);

	function handleStepEnter(index: number) {
		currentStep = index;

		// Update visualization based on step
		if (index === 0 || index === 1 || index === 2) {
			currentViz = 'timeline';
			highlightYear = index === 1 ? 2013 : index === 2 ? 2014 : undefined;
		} else if (index === 3 || index === 4) {
			currentViz = 'stacked';
		} else if (index === 5 || index === 6) {
			currentViz = 'bubbles';
		} else if (index === 7 || index === 8) {
			currentViz = 'sentiment';
		}
	}

	// Filter data based on current step
	let filteredData = $derived.by(() => {
		if (currentStep === 1) {
			return $allMentions.filter((m) => m.release_year === 2013);
		} else if (currentStep === 2) {
			return $allMentions.filter((m) => m.release_year === 2014);
		}
		return $allMentions;
	});
</script>

<svelte:head>
	<title>For The Gram - Instagram's Evolution in Music</title>
</svelte:head>

<!-- Hero Section -->
<section class="hero">
	<div class="prose">
		<h1>For The Gram</h1>
		<p class="subtitle">
			How Instagram transformed from a photo app to a cultural phenomenon—told through the lyrics
			that defined each era.
		</p>
	</div>
</section>

<!-- Scrollytelling Section -->
<section class="scrolly-section">
	<div class="scrolly-graphic">
		{#if currentViz === 'timeline'}
			<Timeline data={filteredData} {highlightYear} />
		{:else if currentViz === 'stacked'}
			<StackedArea data={$allMentions} />
		{:else if currentViz === 'bubbles'}
			<ForceBubbles data={$allMentions} />
		{:else if currentViz === 'sentiment'}
			<SentimentRiver data={$allMentions} />
		{/if}
	</div>

	<div class="scrolly-steps">
		<Scroller onStepEnter={handleStepEnter}>
			<Step index={0}>
				<h2>Chapter 1: The Beginning (2012-2013)</h2>
				<p>
					Instagram launched in 2010, but it took a few years for it to seep into the cultural
					consciousness of music. The first mentions were sparse, experimental.
				</p>
			</Step>

			<Step index={1}>
				<h2>2013: The Breakthrough Year</h2>
				<p>
					Drake's "Started From the Bottom" era marked a turning point. Artists realized Instagram
					wasn't just a platform—it was a new way to project success and connect with fans.
				</p>
				<LyricQuote
					lyric="Girls used to say I'm too regular / Then I got Instagram, now they say I'm flexin'"
					artist="Drake"
					track="Started From the Bottom"
					highlightTerm="Instagram"
				/>
			</Step>

			<Step index={2}>
				<h2>2014: The Flex Era</h2>
				<p>
					By 2014, Instagram had become synonymous with flexing—showing off lifestyle, success, and
					status. "IG" and "the gram" entered the vernacular.
				</p>
				<LyricQuote
					lyric="You ain't even famous / But you doing it for Instagram"
					artist="iLoveMakonnen ft. Drake"
					track="Tuesday"
					highlightTerm="Instagram"
				/>
			</Step>

			<Step index={3}>
				<h2>Chapter 2: Genre Evolution (2015-2018)</h2>
				<p>
					Instagram mentions spread across genres. What started in hip-hop expanded to pop, R&B,
					and beyond. Each genre brought its own perspective on the platform's cultural impact.
				</p>
			</Step>

			<Step index={4}>
				<h2>Hip-Hop Dominance</h2>
				<p>
					Hip-hop led the charge in Instagram references, with artists using the platform as both
					a showcase for success and a commentary on modern culture.
				</p>
			</Step>

			<Step index={5}>
				<h2>Chapter 3: Thematic Clusters (2019-2021)</h2>
				<p>
					As Instagram matured, so did the themes in music. References evolved from simple flexing
					to deeper commentary on fame, authenticity, and relationships.
				</p>
			</Step>

			<Step index={6}>
				<h2>The Authenticity Question</h2>
				<p>
					Artists began questioning Instagram's role in modern life. Was it real connection or
					performative authenticity? The lyrics reflected this tension.
				</p>
				<LyricQuote
					lyric="You on the 'Gram, you ain't really living that life"
					artist="Roddy Ricch"
					track="The Box"
					highlightTerm="Gram"
				/>
			</Step>

			<Step index={7}>
				<h2>Chapter 4: Sentiment Shift (2020-2024)</h2>
				<p>
					The tone of Instagram references shifted over time. Early mentions were celebratory, but
					later lyrics revealed more criticism and ambivalence.
				</p>
			</Step>

			<Step index={8}>
				<h2>The Modern Era</h2>
				<p>
					Today, Instagram is deeply embedded in music culture. From Doja Cat's "I wanna show you
					off on my Instagram" to critiques of performative posting, the platform remains a rich
					source of lyrical inspiration.
				</p>
				<LyricQuote
					lyric="I wanna show you off, show you off / I want to show you off on my Instagram"
					artist="Doja Cat"
					track="Agora Hills"
					highlightTerm="Instagram"
				/>
			</Step>

			<Step index={9}>
				<h2>Explore the Data</h2>
				<p>
					Want to dive deeper? Explore all the mentions, filter by genre and theme, and discover
					how Instagram's cultural presence evolved through music.
				</p>
				<a href="/explore" class="cta-button">Explore the Full Dataset</a>
			</Step>
		</Scroller>
	</div>
</section>

<style>
	.hero {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: var(--space-xl);
		background: radial-gradient(ellipse at center, var(--bg-secondary) 0%, var(--bg-primary) 70%);
	}

	.hero .subtitle {
		font-size: 1.25rem;
		color: var(--text-muted);
		margin-top: var(--space-md);
		max-width: 600px;
	}

	.scrolly-section {
		position: relative;
		min-height: 100vh;
	}

	.scrolly-graphic {
		position: sticky;
		top: 0;
		height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--bg-secondary);
		z-index: 1;
	}

	.scrolly-steps {
		position: relative;
		z-index: 10;
		pointer-events: none;
	}

	.cta-button {
		display: inline-block;
		margin-top: var(--space-md);
		padding: var(--space-md) var(--space-lg);
		background: linear-gradient(135deg, var(--ig-purple), var(--ig-pink));
		color: white;
		text-decoration: none;
		border-radius: 8px;
		font-weight: 600;
		transition: transform 0.2s ease;
		pointer-events: auto;
	}

	.cta-button:hover {
		transform: scale(1.05);
	}
</style>
