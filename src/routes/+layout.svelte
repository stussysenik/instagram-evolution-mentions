<script>
	import '../app.css';

	let { children } = $props();

	let currentPath = $state('');

	if (typeof window !== 'undefined') {
		currentPath = window.location.pathname;
	}
</script>

<nav>
	<ul>
		<li><a href="/" class:active={currentPath === '/'}>Story</a></li>
		<li><a href="/explore" class:active={currentPath === '/explore'}>Explore</a></li>
		<li><a href="/methodology" class:active={currentPath === '/methodology'}>Methodology</a></li>
	</ul>
</nav>

<main>
	{@render children()}
</main>

<style>
	nav {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 1000;
		padding: var(--space-md) var(--space-lg);
		background: rgba(10, 10, 10, 0.8);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--bg-tertiary);
	}

	nav ul {
		display: flex;
		gap: var(--space-lg);
		list-style: none;
		justify-content: center;
		margin: 0;
		padding: 0;
	}

	nav a {
		color: var(--text-secondary);
		font-size: 0.875rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		text-decoration: none;
		transition: color 0.2s ease;
	}

	nav a:hover,
	nav a.active {
		color: var(--ig-pink);
	}

	main {
		padding-top: 60px;
	}
</style>
