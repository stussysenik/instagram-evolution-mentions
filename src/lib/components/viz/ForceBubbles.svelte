<script lang="ts">
	import { onMount } from 'svelte';
	import * as d3 from 'd3';
	import type { InstagramMention, Theme } from '$lib/types';
	import Tooltip from '$lib/components/ui/Tooltip.svelte';

	type Props = {
		data: InstagramMention[];
	};

	let { data }: Props = $props();

	let svg: SVGSVGElement;
	let tooltipData = $state<any>({});
	let tooltipX = $state(0);
	let tooltipY = $state(0);
	let tooltipVisible = $state(false);

	const width = 800;
	const height = 600;

	const themeColors: Record<Theme, string> = {
		'fame': '#E1306C',
		'dating': '#F77737',
		'flexing': '#FCAF45',
		'criticism': '#f87171',
		'lifestyle': '#833AB4',
		'authenticity': '#5851DB',
		'social_media': '#4ade80'
	};

	onMount(() => {
		drawChart();
	});

	$effect(() => {
		if (data) {
			drawChart();
		}
	});

	function drawChart() {
		if (!svg || !data.length) return;

		const container = d3.select(svg);
		container.selectAll('*').remove();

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
			.force('charge', d3.forceManyBody().strength(50))
			.force('center', d3.forceCenter(width / 2, height / 2))
			.force('collision', d3.forceCollide().radius((d: any) => Math.sqrt(d.count) * 10 + 5));

		// Create nodes
		const node = container
			.append('g')
			.selectAll('circle')
			.data(nodes)
			.join('circle')
			.attr('r', (d) => Math.sqrt(d.count) * 10)
			.attr('fill', (d) => themeColors[d.theme])
			.attr('opacity', 0.7)
			.attr('stroke', 'var(--ig-pink)')
			.attr('stroke-width', 2)
			.style('cursor', 'pointer')
			.on('mouseenter', function (event, d) {
				d3.select(this)
					.transition()
					.duration(200)
					.attr('opacity', 1)
					.attr('stroke-width', 3);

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
					.attr('opacity', 0.7)
					.attr('stroke-width', 2);

				tooltipVisible = false;
			});

		// Create labels
		const labels = container
			.append('g')
			.selectAll('text')
			.data(nodes)
			.join('text')
			.text((d) => d.theme)
			.attr('text-anchor', 'middle')
			.attr('dy', '.35em')
			.style('fill', 'white')
			.style('font-size', (d) => Math.min(Math.sqrt(d.count) * 3, 16) + 'px')
			.style('font-weight', '600')
			.style('pointer-events', 'none');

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

<div class="chart-container">
	<svg bind:this={svg} {width} {height}></svg>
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
		display: flex;
		align-items: center;
		justify-content: center;
	}

	svg {
		max-width: 100%;
		height: auto;
	}
</style>
