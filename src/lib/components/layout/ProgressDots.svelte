<script lang="ts">
	type Props = {
		total: number;
		current: number;
		onNavigate?: (index: number) => void;
		labels?: string[];
	};

	let { total, current, onNavigate, labels = [] }: Props = $props();

	function handleClick(index: number) {
		onNavigate?.(index);
	}

	function handleKeydown(e: KeyboardEvent, index: number) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			handleClick(index);
		}
	}
</script>

<nav class="progress-dots" aria-label="Section navigation">
	{#each Array(total) as _, i}
		<button
			class="progress-dot"
			class:active={i === current}
			onclick={() => handleClick(i)}
			onkeydown={(e) => handleKeydown(e, i)}
			aria-label={labels[i] || `Go to section ${i + 1}`}
			aria-current={i === current ? 'step' : undefined}
		></button>
	{/each}
</nav>
