<script lang="ts">
	import { onMount } from 'svelte';
	import * as d3 from 'd3';
	import type { InstagramMention } from '$lib/types';
	import Tooltip from '$lib/components/ui/Tooltip.svelte';

	type Props = {
		data: InstagramMention[];
		highlightYear?: number;
		minimal?: boolean;
	};

	let { data, highlightYear, minimal = false }: Props = $props();

	let svg: SVGSVGElement;
	let containerEl: HTMLDivElement;
	let tooltipData = $state<any>({});
	let tooltipX = $state(0);
	let tooltipY = $state(0);
	let tooltipVisible = $state(false);

	const margin = { top: 40, right: 40, bottom: 60, left: 60 };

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
		const height = rect.height || 400;

		svg.setAttribute('width', String(width));
		svg.setAttribute('height', String(height));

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
		const jitter = () => (Math.random() - 0.5) * 30;

		// Draw dots - minimal style
		g.selectAll('circle')
			.data(data)
			.join('circle')
			.attr('cx', (d) => xScale(d.release_year))
			.attr('cy', (d, i) => yScale(i) + jitter())
			.attr('r', minimal ? 5 : 6)
			.attr('fill', (d) => {
				if (highlightYear && d.release_year === highlightYear) {
					return 'var(--accent)';
				}
				return 'var(--gray-500)';
			})
			.attr('opacity', (d) => {
				if (highlightYear && d.release_year !== highlightYear) {
					return 0.2;
				}
				return 0.7;
			})
			.attr('stroke', 'none')
			.style('cursor', 'pointer')
			.on('mouseenter', function (event, d) {
				d3.select(this)
					.transition()
					.duration(200)
					.attr('r', minimal ? 7 : 8)
					.attr('fill', 'var(--accent)')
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
				const d = d3.select(this).datum() as InstagramMention;
				d3.select(this)
					.transition()
					.duration(200)
					.attr('r', minimal ? 5 : 6)
					.attr('fill', highlightYear && d.release_year === highlightYear ? 'var(--accent)' : 'var(--gray-500)')
					.attr('opacity', highlightYear && d.release_year !== highlightYear ? 0.2 : 0.7);

				tooltipVisible = false;
			});

		// Minimal axes
		const xAxis = d3.axisBottom(xScale).tickFormat(d3.format('d')).tickSize(0).tickPadding(12);

		g.append('g')
			.attr('transform', `translate(0,${innerHeight})`)
			.call(xAxis)
			.call(g => g.select('.domain').remove())
			.selectAll('text')
			.style('fill', 'var(--gray-500)')
			.style('font-size', '14px')
			.style('font-family', 'var(--font-sans)');

		// Subtle baseline
		g.append('line')
			.attr('x1', 0)
			.attr('x2', innerWidth)
			.attr('y1', innerHeight)
			.attr('y2', innerHeight)
			.attr('stroke', 'var(--gray-200)')
			.attr('stroke-width', 1);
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
		min-height: 400px;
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
