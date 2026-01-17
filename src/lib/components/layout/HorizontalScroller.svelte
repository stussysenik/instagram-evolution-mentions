<script lang="ts">
	import { onMount } from 'svelte';

	type Props = {
		onSectionChange?: (index: number) => void;
		children?: import('svelte').Snippet;
	};

	let { onSectionChange, children }: Props = $props();

	let container: HTMLElement;
	let currentSection = $state(0);
	let sectionCount = $state(0);

	// Drag-to-scroll state
	let isDragging = $state(false);
	let startX = 0;
	let scrollLeft = 0;

	// Block vertical wheel events, allow horizontal
	function handleWheel(e: WheelEvent) {
		if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
			e.preventDefault();
		}
	}

	// Drag-to-scroll handlers
	function handleMouseDown(e: MouseEvent) {
		isDragging = true;
		startX = e.pageX - container.offsetLeft;
		scrollLeft = container.scrollLeft;
	}

	function handleMouseMove(e: MouseEvent) {
		if (!isDragging) return;
		e.preventDefault();
		const x = e.pageX - container.offsetLeft;
		const walk = (x - startX) * 1.5;
		container.scrollLeft = scrollLeft - walk;
	}

	function handleMouseUp() {
		isDragging = false;
	}

	function handleMouseLeave() {
		isDragging = false;
	}

	onMount(() => {
		const sections = container.querySelectorAll('.h-section');
		sectionCount = sections.length;

		// Intersection Observer for section tracking
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
						const index = Array.from(sections).indexOf(entry.target as Element);
						if (index !== -1 && index !== currentSection) {
							currentSection = index;
							onSectionChange?.(index);
						}
					}
				});
			},
			{
				root: container,
				threshold: 0.5
			}
		);

		sections.forEach((section) => observer.observe(section));

		// Keyboard navigation
		const handleKeydown = (e: KeyboardEvent) => {
			if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
				e.preventDefault();
				scrollToSection(Math.min(currentSection + 1, sectionCount - 1));
			} else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
				e.preventDefault();
				scrollToSection(Math.max(currentSection - 1, 0));
			} else if (e.key === 'Home') {
				e.preventDefault();
				scrollToSection(0);
			} else if (e.key === 'End') {
				e.preventDefault();
				scrollToSection(sectionCount - 1);
			}
		};

		window.addEventListener('keydown', handleKeydown);

		return () => {
			observer.disconnect();
			window.removeEventListener('keydown', handleKeydown);
		};
	});

	export function scrollToSection(index: number) {
		const sections = container?.querySelectorAll('.h-section');
		if (sections && sections[index]) {
			sections[index].scrollIntoView({ behavior: 'smooth', inline: 'start' });
		}
	}

	export function getCurrentSection() {
		return currentSection;
	}

	export function getSectionCount() {
		return sectionCount;
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex a11y_no_noninteractive_element_interactions -->
<div
	bind:this={container}
	class="horizontal-scroller"
	class:dragging={isDragging}
	role="group"
	aria-label="Horizontal scrolling content - use arrow keys to navigate"
	tabindex="0"
	onwheel={handleWheel}
	onmousedown={handleMouseDown}
	onmousemove={handleMouseMove}
	onmouseup={handleMouseUp}
	onmouseleave={handleMouseLeave}
>
	{@render children?.()}
</div>

<style>
	.horizontal-scroller {
		outline: none;
		cursor: grab;
	}

	.horizontal-scroller.dragging {
		cursor: grabbing;
		user-select: none;
	}

	.horizontal-scroller:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: -2px;
	}
</style>
