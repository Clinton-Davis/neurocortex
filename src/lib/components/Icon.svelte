<script lang="ts">
	// Inline Tabler outline icons (MIT). Replaces the 250 KB icon webfont; add paths here as needed.
	const paths: Record<string, string[]> = {
		'arrow-up-right': ['M17 7l-10 10', 'M8 7l9 0l0 9'],
		bell: [
			'M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6',
			'M9 17v1a3 3 0 0 0 6 0v-1'
		],
		brain: [
			'M15.5 13a3.5 3.5 0 0 0 -3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8',
			'M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1 -7 0v-1.8',
			'M17.5 16a3.5 3.5 0 0 0 0 -7h-.5',
			'M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0',
			'M6.5 16a3.5 3.5 0 0 1 0 -7h.5',
			'M5 9.3v-2.8a3.5 3.5 0 0 1 7 0v10'
		],
		cpu: [
			'M5 6a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -12',
			'M9 9h6v6h-6l0 -6',
			'M3 10h2',
			'M3 14h2',
			'M10 3v2',
			'M14 3v2',
			'M21 10h-2',
			'M21 14h-2',
			'M14 21v-2',
			'M10 21v-2'
		],
		flame: [
			'M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.294 -2.333 5.588c0 3.704 3.134 6.706 7 6.706c3.866 0 7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235'
		]
	};

	let { name, class: className = 'size-4' }: { name: string; class?: string } = $props();
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	class={className}
>
	{#each paths[name] ?? [] as d}
		<path {d} />
	{/each}
</svg>
