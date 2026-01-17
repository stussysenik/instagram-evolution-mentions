<script lang="ts">
	import { onMount } from 'svelte';

	type Props = {
		children?: any;
		onStepEnter?: (index: number) => void;
		onStepExit?: (index: number) => void;
	};

	let { children, onStepEnter, onStepExit }: Props = $props();

	let scrollyContainer: HTMLDivElement;
	let currentStep = $state(0);

	onMount(() => {
		const steps = scrollyContainer.querySelectorAll('.scrolly-step');

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const stepElement = entry.target as HTMLElement;
					const stepIndex = parseInt(stepElement.dataset.stepIndex || '0');

					if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
						currentStep = stepIndex;
						onStepEnter?.(stepIndex);
					} else if (!entry.isIntersecting) {
						onStepExit?.(stepIndex);
					}
				});
			},
			{
				threshold: [0, 0.5, 1],
				rootMargin: '-20% 0px -20% 0px'
			}
		);

		steps.forEach((step) => observer.observe(step));

		return () => {
			steps.forEach((step) => observer.unobserve(step));
		};
	});
</script>

<div class="scrolly-container" bind:this={scrollyContainer}>
	{@render children?.()}
</div>

<style>
	.scrolly-container {
		position: relative;
	}
</style>
