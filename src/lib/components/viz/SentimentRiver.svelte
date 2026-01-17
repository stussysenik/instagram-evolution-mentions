<script lang="ts">
	import { onMount } from 'svelte';
	import * as d3 from 'd3';
	import type { InstagramMention, Sentiment } from '$lib/types';

	type Props = {
		data: InstagramMention[];
		minimal?: boolean;
	};

	let { data, minimal = false }: Props = $props();

	let svg: SVGSVGElement;
	let containerEl: HTMLDivElement;

	const margin = { top: 60, right: 120, bottom: 60, left: 60 };

	// Minimal sentiment colors
	const sentimentColors: Record<Sentiment, string> = {
		'positive': '#06D6A0',
		'negative': '#EF476F',
		'neutral': '#ADB5BD'
	};

	const sentiments: Sentiment[] = ['positive', 'neutral', 'negative'];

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

		// Group by year and sentiment
		const yearSentimentMap = new Map<number, Record<Sentiment, number>>();

		data.forEach((mention) => {
			const year = mention.release_year;
			if (!yearSentimentMap.has(year)) {
				yearSentimentMap.set(year, {
					'positive': 0,
					'negative': 0,
					'neutral': 0
				});
			}
			const yearData = yearSentimentMap.get(year)!;
			yearData[mention.sentiment]++;
		});

		// Convert to array format
		const chartData = Array.from(yearSentimentMap.keys())
			.sort()
			.map((year) => ({
				year,
				...yearSentimentMap.get(year)
			}));

		// Scales
		const xScale = d3
			.scaleLinear()
			.domain([2012, 2024])
			.range([0, innerWidth]);

		const maxY = d3.max(chartData, (d) =>
			sentiments.reduce((sum, sentiment) => sum + (d[sentiment] || 0), 0)
		) || 10;

		const yScale = d3
			.scaleLinear()
			.domain([-maxY / 2, maxY / 2])
			.range([innerHeight, 0]);

		// Stack data using centered baseline for streamgraph effect
		const stack = d3
			.stack<any>()
			.keys(sentiments)
			.offset(d3.stackOffsetWiggle);

		const series = stack(chartData);

		// Create area generator
		const area = d3
			.area<any>()
			.x((d) => xScale(d.data.year))
			.y0((d) => yScale(d[0]))
			.y1((d) => yScale(d[1]))
			.curve(d3.curveBasis);

		// Draw areas - minimal style
		g.selectAll('path.area')
			.data(series)
			.join('path')
			.attr('class', 'area')
			.attr('d', area)
			.attr('fill', (d) => sentimentColors[d.key as Sentiment])
			.attr('opacity', minimal ? 0.65 : 0.75)
			.attr('stroke', 'var(--white)')
			.attr('stroke-width', minimal ? 1 : 0.5);

		// Minimal x-axis at center
		const xAxis = d3.axisBottom(xScale).tickFormat(d3.format('d')).tickSize(0).tickPadding(12);

		g.append('g')
			.attr('transform', `translate(0,${innerHeight / 2})`)
			.call(xAxis)
			.call(g => g.select('.domain').remove())
			.selectAll('text')
			.style('fill', 'var(--gray-500)')
			.style('font-size', '14px')
			.style('font-family', 'var(--font-sans)');

		// Subtle center line
		g.append('line')
			.attr('x1', 0)
			.attr('x2', innerWidth)
			.attr('y1', innerHeight / 2)
			.attr('y2', innerHeight / 2)
			.attr('stroke', 'var(--gray-200)')
			.attr('stroke-width', 1);

		// Minimal legend
		const legend = g
			.append('g')
			.attr('transform', `translate(${innerWidth + 20}, ${innerHeight / 2 - 40})`);

		sentiments.forEach((sentiment, i) => {
			const legendRow = legend
				.append('g')
				.attr('transform', `translate(0, ${i * 28})`);

			legendRow
				.append('circle')
				.attr('cx', 6)
				.attr('cy', 6)
				.attr('r', 5)
				.attr('fill', sentimentColors[sentiment]);

			legendRow
				.append('text')
				.attr('x', 18)
				.attr('y', 10)
				.text(sentiment)
				.style('font-size', '12px')
				.style('fill', 'var(--gray-600)')
				.style('font-family', 'var(--font-sans)');
		});
	}
</script>

<div bind:this={containerEl} class="chart-container" class:minimal>
	<svg bind:this={svg}></svg>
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
