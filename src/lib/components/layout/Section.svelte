<script lang="ts">
	type Props = {
		id?: string;
		align?: 'center' | 'start' | 'end' | 'between';
		direction?: 'row' | 'column';
		gap?: 'sm' | 'md' | 'lg' | 'xl';
		background?: 'white' | 'light';
		children?: import('svelte').Snippet;
	};

	let {
		id,
		align = 'center',
		direction = 'column',
		gap = 'lg',
		background = 'white',
		children
	}: Props = $props();

	const alignMap = {
		center: 'center',
		start: 'flex-start',
		end: 'flex-end',
		between: 'space-between'
	};

	const gapMap = {
		sm: 'var(--space-sm)',
		md: 'var(--space-md)',
		lg: 'var(--space-lg)',
		xl: 'var(--space-xl)'
	};
</script>

<section
	{id}
	class="h-section"
	class:bg-white={background === 'white'}
	class:bg-light={background === 'light'}
	style:flex-direction={direction}
	style:justify-content={alignMap[align]}
	style:gap={gapMap[gap]}
	aria-labelledby={id ? `${id}-heading` : undefined}
>
	{@render children?.()}
</section>

<style>
	.h-section {
		text-align: center;
	}

	.bg-white {
		background: var(--white);
	}

	.bg-light {
		background: var(--gray-100);
	}
</style>
