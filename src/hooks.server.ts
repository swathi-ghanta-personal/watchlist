import type { Handle, HandleServerError } from '@sveltejs/kit';
import { building } from '$app/environment';
import { auth } from '$lib/server/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';

const handleBetterAuth: Handle = async ({ event, resolve }) => {
	try {
		const session = await auth.api.getSession({ headers: event.request.headers });
		if (session) {
			event.locals.session = session.session;
			event.locals.user = session.user;
		}
	} catch (err) {
		console.error('[hooks] auth.getSession failed; continuing as anonymous', {
			path: event.url.pathname,
			err
		});
	}

	return svelteKitHandler({ event, resolve, auth, building });
};

export const handle: Handle = handleBetterAuth;

export const handleError: HandleServerError = ({ error, event, status, message }) => {
	const userId = event.locals.user?.id;
	const serialized =
		error instanceof Error
			? { name: error.name, message: error.message, stack: error.stack }
			: error;

	console.error('[handleError]', {
		status,
		message,
		path: event.url.pathname,
		method: event.request.method,
		userId,
		error: serialized
	});

	return {
		message:
			status === 404 ? 'Page not found.' : 'Something went wrong on our end. Please try again.'
	};
};
