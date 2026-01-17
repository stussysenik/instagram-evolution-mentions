<script lang="ts">
	import DataExplorer from '$lib/components/viz/DataExplorer.svelte';
</script>

<svelte:head>
	<title>Explore the Data - For The Gram</title>
</svelte:head>

<section class="explore-page">
	<div class="prose">
		<h1>Explore the Dataset</h1>
		<p>
			Browse through all Instagram mentions in music from 2012 to 2024. Filter by genre, sentiment,
			theme, and more to discover patterns and insights.
		</p>
	</div>

	<DataExplorer />
</section>

<style>
	.explore-page {
		min-height: 100vh;
		padding: var(--space-xl) var(--space-md);
	}

	.explore-page .prose {
		text-align: center;
		margin-bottom: var(--space-xl);
	}
</style>
