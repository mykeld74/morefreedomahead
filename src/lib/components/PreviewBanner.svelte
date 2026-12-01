<script lang="ts">
	import { page } from '$app/state';

	let { enabled = false }: { enabled?: boolean } = $props();

	const exitHref = $derived(`/preview/disable?redirect=${encodeURIComponent(page.url.pathname)}`);
</script>

{#if enabled}
	<div class="previewBanner" role="status">
		<p>Preview mode is on — draft content and Studio edit overlays are active.</p>
		<a href={exitHref}>Exit preview</a>
	</div>
{/if}

<style>
	.previewBanner {
		position: sticky;
		top: 0;
		z-index: 100;
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 0.75rem;
		align-items: center;
		padding: 0.65rem 1.2rem;
		background: #85141c;
		color: #ffffff;
		font-size: 0.92rem;
	}

	.previewBanner p {
		margin: 0;
		color: inherit;
		max-width: none;
	}

	.previewBanner a {
		color: #ffffff;
		font-weight: 700;
		text-decoration: underline;
		white-space: nowrap;
	}

	.previewBanner a:hover {
		color: #f1eee6;
	}
</style>
