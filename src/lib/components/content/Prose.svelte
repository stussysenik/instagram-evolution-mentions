<script lang="ts">
	type Props = {
		align?: 'left' | 'center' | 'right';
		size?: 'sm' | 'md' | 'lg';
		children?: import('svelte').Snippet;
	};

	let { align = 'center', size = 'md', children }: Props = $props();

	const sizeMap = {
		sm: '1rem',
		md: 'var(--body-size)',
		lg: '1.25rem'
	};
</script>

<div class="minimal-prose" style:text-align={align} style:font-size={sizeMap[size]}>
	{@render children?.()}
</div>
