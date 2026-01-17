<script lang="ts">
	import { onMount } from 'svelte';
	import * as d3 from 'd3';
	import type { InstagramMention, Theme } from '$lib/types';
	import Tooltip from '$lib/components/ui/Tooltip.svelte';

	type Props = {
		data: InstagramMention[];
		minimal?: boolean;
	};

	let { data, minimal = false }: Props = $props();

	let svg: SVGSVGElement;
	let containerEl: HTMLDivElement;
	let tooltipData = $state<any>({});
	let tooltipX = $state(0);
	let tooltipY = $state(0);
	let tooltipVisible = $state(false);

	// Minimal theme colors
	const themeColors: Record<Theme, string> = {
		'fame': '#FF006E',
		'dating': '#FB5607',
		'flexing': '#FFBE0B',
		'criticism': '#EF476F',
		'lifestyle': '#8338EC',
		'authenticity': '#3A86FF',
		'social_media': '#06D6A0'
	};

	onMount(() => {
		drawChart();
		const resizeObserver = new ResizeObserver(() => drawChart());
		resizeObserver.observe(containerEl);
		return () => resizeObserver.disconnect();
	});

	$effect(() => {
		if (data) {
			drawChart();
		}
	});

	function drawChart() {
		if (!svg || !containerEl || !data.length) return;

		const container = d3.select(svg);
		container.selectAll('*').remove();

		const rect = containerEl.getBoundingClientRect();
		const width = rect.width || 800;
		const height = rect.height || 600;

		svg.setAttribute('width', String(width));
		svg.setAttribute('height', String(height));

		// Count mentions by theme
		const themeCount = new Map<Theme, { theme: Theme; count: number; examples: InstagramMention[] }>();

		data.forEach((mention) => {
			mention.themes.forEach((theme) => {
				if (!themeCount.has(theme)) {
					themeCount.set(theme, { theme, count: 0, examples: [] });
				}
				const themeData = themeCount.get(theme)!;
				themeData.count++;
				if (themeData.examples.length < 3) {
					themeData.examples.push(mention);
				}
			});
		});

		const nodes = Array.from(themeCount.values());

		// Create force simulation
		const simulation = d3
			.forceSimulation(nodes as any)
			.force('charge', d3.forceManyBody().strength(80))
			.force('center', d3.forceCenter(width / 2, height / 2))
			.force('collision', d3.forceCollide().radius((d: any) => Math.sqrt(d.count) * 12 + 10));

		// Create nodes - minimal style
		const node = container
			.append('g')
			.selectAll('circle')
			.data(nodes)
			.join('circle')
			.attr('r', (d) => Math.sqrt(d.count) * 10)
			.attr('fill', (d) => themeColors[d.theme])
			.attr('opacity', minimal ? 0.6 : 0.7)
			.attr('stroke', 'none')
			.style('cursor', 'pointer')
			.on('mouseenter', function (event, d) {
				d3.select(this)
					.transition()
					.duration(200)
					.attr('opacity', 1)
					.attr('stroke', 'var(--accent)')
					.attr('stroke-width', 2);

				tooltipData = {
					label: d.theme,
					count: d.count
				};
				tooltipX = event.pageX;
				tooltipY = event.pageY;
				tooltipVisible = true;
			})
			.on('mouseleave', function () {
				d3.select(this)
					.transition()
					.duration(200)
					.attr('opacity', minimal ? 0.6 : 0.7)
					.attr('stroke', 'none');

				tooltipVisible = false;
			});

		// Create labels - minimal style
		const labels = container
			.append('g')
			.selectAll('text')
			.data(nodes)
			.join('text')
			.text((d) => d.theme)
			.attr('text-anchor', 'middle')
			.attr('dy', '.35em')
			.style('fill', 'var(--white)')
			.style('font-size', (d) => Math.min(Math.sqrt(d.count) * 3, 14) + 'px')
			.style('font-weight', '500')
			.style('font-family', 'var(--font-sans)')
			.style('pointer-events', 'none')
			.style('text-transform', 'lowercase');

		// Update positions on tick
		simulation.on('tick', () => {
			node
				.attr('cx', (d: any) => d.x)
				.attr('cy', (d: any) => d.y);

			labels
				.attr('x', (d: any) => d.x)
				.attr('y', (d: any) => d.y);
		});
	}
</script>

<div bind:this={containerEl} class="chart-container" class:minimal>
	<svg bind:this={svg}></svg>
	<Tooltip
		x={tooltipX}
		y={tooltipY}
		visible={tooltipVisible}
		data={tooltipData}
	/>
</div>

<style>
	.chart-container {
		width: 100%;
		height: 100%;
		min-height: 500px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.chart-container.minimal {
		background: transparent;
	}

	svg {
		width: 100%;
		height: 100%;
	}
</style>
