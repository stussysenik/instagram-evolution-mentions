<script lang="ts">
	import { onMount } from 'svelte';
	import * as d3 from 'd3';
	import type { InstagramMention, Genre } from '$lib/types';

	type Props = {
		data: InstagramMention[];
		minimal?: boolean;
	};

	let { data, minimal = false }: Props = $props();

	let svg: SVGSVGElement;
	let containerEl: HTMLDivElement;

	const margin = { top: 40, right: 120, bottom: 60, left: 60 };

	// Minimal muted colors
	const genreColors: Record<Genre, string> = {
		'hip-hop': '#FF006E',
		'pop': '#8338EC',
		'r&b': '#FB5607',
		'rock': '#3A86FF',
		'country': '#FFBE0B',
		'electronic': '#06D6A0',
		'other': '#ADB5BD'
	};

	const genres: Genre[] = ['hip-hop', 'pop', 'r&b', 'rock', 'country', 'electronic', 'other'];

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

		// Draw areas - minimal style
		g.selectAll('path.area')
			.data(series)
			.join('path')
			.attr('class', 'area')
			.attr('d', area)
			.attr('fill', (d) => genreColors[d.key as Genre])
			.attr('opacity', minimal ? 0.7 : 0.8)
			.attr('stroke', 'var(--white)')
			.attr('stroke-width', minimal ? 1 : 0.5);

		// Minimal axes
		const xAxis = d3.axisBottom(xScale).tickFormat(d3.format('d')).tickSize(0).tickPadding(12);
		const yAxis = d3.axisLeft(yScale).ticks(5).tickSize(0).tickPadding(12);

		g.append('g')
			.attr('transform', `translate(0,${innerHeight})`)
			.call(xAxis)
			.call(g => g.select('.domain').remove())
			.selectAll('text')
			.style('fill', 'var(--gray-500)')
			.style('font-size', '14px')
			.style('font-family', 'var(--font-sans)');

		g.append('g')
			.call(yAxis)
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

		// Minimal legend
		const legend = g
			.append('g')
			.attr('transform', `translate(${innerWidth + 20}, 0)`);

		genres.filter(g => {
			const total = chartData.reduce((sum, d) => sum + (d[g] || 0), 0);
			return total > 0;
		}).forEach((genre, i) => {
			const legendRow = legend
				.append('g')
				.attr('transform', `translate(0, ${i * 24})`);

			legendRow
				.append('circle')
				.attr('cx', 6)
				.attr('cy', 6)
				.attr('r', 5)
				.attr('fill', genreColors[genre]);

			legendRow
				.append('text')
				.attr('x', 18)
				.attr('y', 10)
				.text(genre)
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
