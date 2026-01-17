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
		background: rgba(255, 255, 255, 0.95);
		backdrop-filter: blur(10px);
		border: 1px solid var(--gray-200);
		border-radius: 12px;
		padding: var(--space-lg);
		max-width: 400px;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
	}
</style>
