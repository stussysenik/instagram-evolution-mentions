<script lang="ts">
	import { onMount } from 'svelte';
	import * as d3 from 'd3';
	import type { InstagramMention, Genre } from '$lib/types';

	type Props = {
		data: InstagramMention[];
	};

	let { data }: Props = $props();

	let svg: SVGSVGElement;

	const margin = { top: 20, right: 100, bottom: 40, left: 40 };
	const width = 800;
	const height = 400;

	const genreColors: Record<Genre, string> = {
		'hip-hop': '#E1306C',
		'pop': '#833AB4',
		'r&b': '#F77737',
		'rock': '#5851DB',
		'country': '#FCAF45',
		'electronic': '#833AB4',
		'other': '#666666'
	};

	const genres: Genre[] = ['hip-hop', 'pop', 'r&b', 'rock', 'country', 'electronic', 'other'];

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

		// Group by year and genre
		const yearGenreMap = new Map<number, Record<Genre, number>>();

		data.forEach((mention) => {
			const year = mention.release_year;
			if (!yearGenreMap.has(year)) {
				yearGenreMap.set(year, {
					'hip-hop': 0,
					'pop': 0,
					'r&b': 0,
					'rock': 0,
					'country': 0,
					'electronic': 0,
					'other': 0
				});
			}
			const yearData = yearGenreMap.get(year)!;
			mention.genres.forEach((genre) => {
				yearData[genre]++;
			});
		});

		// Convert to array format
		const chartData = Array.from(yearGenreMap.keys())
			.sort()
			.map((year) => ({
				year,
				...yearGenreMap.get(year)
			}));

		// Scales
		const xScale = d3
			.scaleLinear()
			.domain([2012, 2024])
			.range([0, innerWidth]);

		const maxY = d3.max(chartData, (d) =>
			genres.reduce((sum, genre) => sum + (d[genre] || 0), 0)
		) || 10;

		const yScale = d3
			.scaleLinear()
			.domain([0, maxY])
			.range([innerHeight, 0]);

		// Stack data
		const stack = d3.stack<any>().keys(genres);
		const series = stack(chartData);

		// Create area generator
		const area = d3
			.area<any>()
			.x((d) => xScale(d.data.year))
			.y0((d) => yScale(d[0]))
			.y1((d) => yScale(d[1]))
			.curve(d3.curveMonotoneX);

		// Draw areas
		g.selectAll('path')
			.data(series)
			.join('path')
			.attr('d', area)
			.attr('fill', (d) => genreColors[d.key as Genre])
			.attr('opacity', 0.8)
			.attr('stroke', '#0a0a0a')
			.attr('stroke-width', 1);

		// Axes
		const xAxis = d3.axisBottom(xScale).tickFormat(d3.format('d'));
		const yAxis = d3.axisLeft(yScale);

		g.append('g')
			.attr('transform', `translate(0,${innerHeight})`)
			.call(xAxis)
			.selectAll('text')
			.style('fill', '#a0a0a0');

		g.append('g')
			.call(yAxis)
			.selectAll('text')
			.style('fill', '#a0a0a0');

		g.selectAll('.domain, .tick line').style('stroke', '#1f1f1f');

		// Legend
		const legend = g
			.append('g')
			.attr('transform', `translate(${innerWidth + 10}, 0)`);

		genres.forEach((genre, i) => {
			const legendRow = legend
				.append('g')
				.attr('transform', `translate(0, ${i * 20})`);

			legendRow
				.append('rect')
				.attr('width', 12)
				.attr('height', 12)
				.attr('fill', genreColors[genre]);

			legendRow
				.append('text')
				.attr('x', 18)
				.attr('y', 10)
				.text(genre)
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
