<script lang="ts">
	import { onMount } from 'svelte';
	import * as d3 from 'd3';
	import type { InstagramMention } from '$lib/types';
	import Tooltip from '$lib/components/ui/Tooltip.svelte';

	type Props = {
		data: InstagramMention[];
		highlightYear?: number;
	};

	let { data, highlightYear }: Props = $props();

	let svg: SVGSVGElement;
	let tooltipData = $state<any>({});
	let tooltipX = $state(0);
	let tooltipY = $state(0);
	let tooltipVisible = $state(false);

	const margin = { top: 20, right: 20, bottom: 40, left: 40 };
	const width = 800;
	const height = 400;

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

		const innerWidth = width - margin.left - margin.right;
		const innerHeight = height - margin.top - margin.bottom;

		const g = container
			.append('g')
			.attr('transform', `translate(${margin.left},${margin.top})`);

		// Scales
		const xScale = d3
			.scaleLinear()
			.domain([2012, 2024])
			.range([0, innerWidth]);

		const yScale = d3
			.scaleLinear()
			.domain([0, data.length])
			.range([innerHeight, 0]);

		// Add jitter for overlapping points
		const jitter = () => (Math.random() - 0.5) * 20;

		// Draw dots
		g.selectAll('circle')
			.data(data)
			.join('circle')
			.attr('cx', (d) => xScale(d.release_year))
			.attr('cy', (d, i) => yScale(i) + jitter())
			.attr('r', 6)
			.attr('fill', (d) => {
				if (highlightYear && d.release_year === highlightYear) {
					return 'var(--ig-pink)';
				}
				return 'var(--ig-purple)';
			})
			.attr('opacity', (d) => {
				if (highlightYear && d.release_year !== highlightYear) {
					return 0.2;
				}
				return 0.7;
			})
			.attr('stroke', 'var(--ig-pink)')
			.attr('stroke-width', 1)
			.style('cursor', 'pointer')
			.on('mouseenter', function (event, d) {
				d3.select(this)
					.transition()
					.duration(200)
					.attr('r', 8)
					.attr('opacity', 1);

				tooltipData = {
					track: d.track_name,
					artist: d.artist_name,
					year: d.release_year,
					lyric: d.lyric_line.substring(0, 80) + '...'
				};
				tooltipX = event.pageX;
				tooltipY = event.pageY;
				tooltipVisible = true;
			})
			.on('mouseleave', function () {
				d3.select(this)
					.transition()
					.duration(200)
					.attr('r', 6)
					.attr('opacity', highlightYear && (d3.select(this).datum() as any).release_year !== highlightYear ? 0.2 : 0.7);

				tooltipVisible = false;
			});

		// Axes
		const xAxis = d3.axisBottom(xScale).tickFormat(d3.format('d'));
		const yAxis = d3.axisLeft(yScale).ticks(0);

		g.append('g')
			.attr('transform', `translate(0,${innerHeight})`)
			.call(xAxis)
			.selectAll('text')
			.style('fill', 'var(--text-secondary)');

		g.append('g')
			.call(yAxis)
			.selectAll('text')
			.style('fill', 'var(--text-secondary)');

		g.selectAll('.domain, .tick line').style('stroke', 'var(--bg-tertiary)');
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
