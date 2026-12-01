import { handlePreviewMode, handleQueryLoader, setServerClient } from '@sanity/sveltekit';
import { redirect, type Handle } from '@sveltejs/kit';
import { sequence } from '@sveltejs/kit/hooks';
import { env } from '$env/dynamic/private';
import { serverClient } from '$lib/sanity/client.server';

setServerClient(serverClient);

// Preview mode is switched on by a cookie that must equal the server's preview secret.
// handlePreviewMode makes a random one at load time, which Workers forbid, and a random
// one would differ per worker instance anyway, so the cookie would stop matching.
// Derive a stable secret from server-only config instead, inside the first request.
const previewSecret = async () => {
	const seed = env.SANITY_PREVIEW_SECRET || env.SANITY_API_READ_TOKEN;
	if (!seed) return crypto.randomUUID();
	const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`preview:${seed}`));
	return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
};

let previewHandle: Promise<Handle> | undefined;
const lazyPreviewMode: Handle = async (input) => {
	previewHandle ??= previewSecret().then((secret) =>
		handlePreviewMode({ client: serverClient, preview: { redirect, secret } })
	);
	return (await previewHandle)(input);
};

export const handle = sequence(lazyPreviewMode, handleQueryLoader());
