<script lang="ts">
	import { onMount } from 'svelte';
	import * as d3 from 'd3';
	import type { InstagramMention, Sentiment } from '$lib/types';

	type Props = {
		data: InstagramMention[];
	};

	let { data }: Props = $props();

	let svg: SVGSVGElement;

	const margin = { top: 20, right: 100, bottom: 40, left: 40 };
	const width = 800;
	const height = 400;

	const sentimentColors: Record<Sentiment, string> = {
		'positive': '#4ade80',
		'negative': '#f87171',
		'neutral': '#a0a0a0'
	};

	const sentiments: Sentiment[] = ['positive', 'neutral', 'negative'];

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
			.domain([0, maxY])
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

		// Draw areas
		g.selectAll('path')
			.data(series)
			.join('path')
			.attr('d', area)
			.attr('fill', (d) => sentimentColors[d.key as Sentiment])
			.attr('opacity', 0.8)
			.attr('stroke', '#0a0a0a')
			.attr('stroke-width', 1);

		// Axes
		const xAxis = d3.axisBottom(xScale).tickFormat(d3.format('d'));

		g.append('g')
			.attr('transform', `translate(0,${innerHeight / 2})`)
			.call(d3.axisBottom(xScale).tickFormat(d3.format('d')))
			.selectAll('text')
			.style('fill', '#a0a0a0');

		g.selectAll('.domain, .tick line').style('stroke', '#1f1f1f');

		// Legend
		const legend = g
			.append('g')
			.attr('transform', `translate(${innerWidth + 10}, ${innerHeight / 2 - 30})`);

		sentiments.forEach((sentiment, i) => {
			const legendRow = legend
				.append('g')
				.attr('transform', `translate(0, ${i * 20})`);

			legendRow
				.append('rect')
				.attr('width', 12)
				.attr('height', 12)
				.attr('fill', sentimentColors[sentiment]);

			legendRow
				.append('text')
				.attr('x', 18)
				.attr('y', 10)
				.text(sentiment)
				.style('font-size', '12px')
				.style('fill', '#a0a0a0');
		});
	}
</script>

<div class="chart-container">
	<svg bind:this={svg} {width} {height}></svg>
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
