<script lang="ts">
	type Props = {
		index: number;
		children?: any;
	};

	let { index, children }: Props = $props();
</script>

<div class="scrolly-step" data-step-index={index}>
	<div class="step-content">
		{@render children?.()}
	</div>
</div>

<style>
	.scrolly-step {
		min-height: 80vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-lg);
	}

	.step-content {
		background: rgba(10, 10, 10, 0.9);
		backdrop-filter: blur(10px);
		border: 1px solid var(--bg-tertiary);
		border-radius: 12px;
		padding: var(--space-lg);
		max-width: 400px;
	}
</style>
