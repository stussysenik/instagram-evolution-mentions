<script lang="ts">
	type Props = {
		x: number;
		y: number;
		visible: boolean;
		data?: {
			track?: string;
			artist?: string;
			year?: number;
			lyric?: string;
			genre?: string;
			sentiment?: string;
			count?: number;
			label?: string;
			value?: string | number;
		};
	};

	let { x = 0, y = 0, visible = false, data = {} }: Props = $props();
</script>

{#if visible && data}
	<div
		class="tooltip"
		style="left: {x}px; top: {y}px;"
	>
		{#if data.track && data.artist}
			<div class="tooltip-title">{data.track}</div>
			<div class="tooltip-subtitle">{data.artist}</div>
		{/if}

		{#if data.year}
			<div class="tooltip-meta">{data.year}</div>
		{/if}

		{#if data.lyric}
			<div class="tooltip-lyric">"{data.lyric}"</div>
		{/if}

		{#if data.genre}
			<div class="tooltip-badge">{data.genre}</div>
		{/if}

		{#if data.sentiment}
			<div class="tooltip-badge sentiment-{data.sentiment}">{data.sentiment}</div>
		{/if}

		{#if data.count !== undefined}
			<div class="tooltip-stat">{data.count} mentions</div>
		{/if}

		{#if data.label && data.value !== undefined}
			<div class="tooltip-row">
				<span class="tooltip-label">{data.label}:</span>
				<span class="tooltip-value">{data.value}</span>
			</div>
		{/if}
	</div>
{/if}

<style>
	.tooltip {
		position: absolute;
		background: var(--white);
		border: none;
		border-radius: 4px;
		padding: var(--space-sm) var(--space-md);
		font-size: 0.875rem;
		font-family: var(--font-sans);
		pointer-events: none;
		z-index: 100;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
		max-width: 280px;
		transform: translate(-50%, -120%);
	}

	.tooltip-title {
		font-weight: 600;
		color: var(--black);
		margin-bottom: 2px;
	}

	.tooltip-subtitle {
		color: var(--gray-600);
		font-size: 0.8125rem;
		margin-bottom: var(--space-xs);
	}

	.tooltip-meta {
		color: var(--gray-500);
		font-size: 0.75rem;
		margin-bottom: var(--space-xs);
	}

	.tooltip-lyric {
		font-style: italic;
		color: var(--gray-600);
		margin-top: var(--space-xs);
		padding-top: var(--space-xs);
		border-top: 1px solid var(--gray-200);
		font-size: 0.8125rem;
		line-height: 1.4;
	}

	.tooltip-badge {
		display: inline-block;
		padding: 2px 8px;
		background: var(--gray-100);
		border-radius: 12px;
		font-size: 0.75rem;
		margin-top: var(--space-xs);
		color: var(--gray-600);
	}

	.tooltip-badge.sentiment-positive {
		background: rgba(6, 214, 160, 0.15);
		color: #059669;
	}

	.tooltip-badge.sentiment-negative {
		background: rgba(239, 71, 111, 0.15);
		color: #dc2626;
	}

	.tooltip-badge.sentiment-neutral {
		background: var(--gray-100);
		color: var(--gray-600);
	}

	.tooltip-stat {
		font-weight: 600;
		color: var(--accent);
		margin-top: var(--space-xs);
	}

	.tooltip-row {
		display: flex;
		justify-content: space-between;
		gap: var(--space-md);
		margin-top: var(--space-xs);
	}

	.tooltip-label {
		color: var(--gray-500);
	}

	.tooltip-value {
		color: var(--black);
		font-weight: 500;
	}
</style>
