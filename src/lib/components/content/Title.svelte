<script lang="ts">
	type Props = {
		level?: 1 | 2 | 3;
		accent?: boolean;
		id?: string;
		children?: import('svelte').Snippet;
	};

	let { level = 1, accent = false, id, children }: Props = $props();
</script>

{#if level === 1}
	<h1 {id} class="minimal-title" class:minimal-title--accent={accent}>
		{@render children?.()}
	</h1>
{:else if level === 2}
	<h2 {id} class="minimal-title minimal-title--h2" class:minimal-title--accent={accent}>
		{@render children?.()}
	</h2>
{:else}
	<h3 {id} class="minimal-title minimal-title--h3" class:minimal-title--accent={accent}>
		{@render children?.()}
	</h3>
{/if}

<style>
	.minimal-title--h2 {
		font-size: clamp(2rem, 5vw, 3.5rem);
	}

	.minimal-title--h3 {
		font-size: clamp(1.5rem, 3vw, 2rem);
	}
</style>
