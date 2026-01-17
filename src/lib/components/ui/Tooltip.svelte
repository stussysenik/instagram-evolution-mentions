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
		background: var(--bg-tertiary);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 8px;
		padding: var(--space-sm) var(--space-md);
		font-size: 0.875rem;
		pointer-events: none;
		z-index: 100;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
		max-width: 300px;
		transform: translate(-50%, -120%);
		backdrop-filter: blur(10px);
	}

	.tooltip-title {
		font-weight: 600;
		color: var(--text-primary);
		margin-bottom: 2px;
	}

	.tooltip-subtitle {
		color: var(--text-secondary);
		font-size: 0.8125rem;
		margin-bottom: var(--space-xs);
	}

	.tooltip-meta {
		color: var(--text-muted);
		font-size: 0.75rem;
		margin-bottom: var(--space-xs);
	}

	.tooltip-lyric {
		font-style: italic;
		color: var(--text-secondary);
		margin-top: var(--space-xs);
		padding-top: var(--space-xs);
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		font-size: 0.8125rem;
		line-height: 1.4;
	}

	.tooltip-badge {
		display: inline-block;
		padding: 2px 8px;
		background: var(--bg-secondary);
		border-radius: 12px;
		font-size: 0.75rem;
		margin-top: var(--space-xs);
		color: var(--text-secondary);
	}

	.tooltip-badge.sentiment-positive {
		background: rgba(74, 222, 128, 0.2);
		color: var(--sentiment-positive);
	}

	.tooltip-badge.sentiment-negative {
		background: rgba(248, 113, 113, 0.2);
		color: var(--sentiment-negative);
	}

	.tooltip-badge.sentiment-neutral {
		background: rgba(160, 160, 160, 0.2);
		color: var(--sentiment-neutral);
	}

	.tooltip-stat {
		font-weight: 600;
		color: var(--ig-pink);
		margin-top: var(--space-xs);
	}

	.tooltip-row {
		display: flex;
		justify-content: space-between;
		gap: var(--space-md);
		margin-top: var(--space-xs);
	}

	.tooltip-label {
		color: var(--text-muted);
	}

	.tooltip-value {
		color: var(--text-primary);
		font-weight: 500;
	}
</style>
