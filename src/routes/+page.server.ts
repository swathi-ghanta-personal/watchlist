import { fail, redirect } from '@sveltejs/kit';
import { and, desc, eq } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';
import { auth } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { movie } from '$lib/server/db/schema';
import { toSmartTypography } from '$lib/smartTypography';

type Movie = typeof movie.$inferSelect;

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		redirect(302, '/login');
	}

	const userId = event.locals.user.id;
	let movies: Movie[] = [];
	let loadError: string | null = null;

	try {
		movies = await db
			.select()
			.from(movie)
			.where(eq(movie.userId, userId))
			.orderBy(desc(movie.createdAt));
	} catch (err) {
		console.error('[+page.server load] failed to load movies', { userId, err });
		loadError = 'Could not load your watchlist. Please refresh to try again.';
	}

	return { user: event.locals.user, movies, loadError };
};

export const actions: Actions = {
	addMovie: async (event) => {
		if (!event.locals.user) {
			return fail(401, { message: 'You\u2019re not signed in.' });
		}

		const formData = await event.request.formData();
		const title = formData.get('title')?.toString().trim() ?? '';

		if (!title) {
			return fail(400, { message: 'Title is required' });
		}

		try {
			await db.insert(movie).values({
				userId: event.locals.user.id,
				title: toSmartTypography(title)
			});
		} catch (err) {
			console.error('[addMovie] insert failed', { userId: event.locals.user.id, err });
			return fail(500, { message: 'Could not add movie. Please try again.' });
		}
	},
	deleteMovie: async (event) => {
		if (!event.locals.user) {
			return fail(401, { message: 'You\u2019re not signed in.' });
		}

		const formData = await event.request.formData();
		const idRaw = formData.get('movieId')?.toString();
		const movieId = idRaw ? Number.parseInt(idRaw, 10) : NaN;

		if (!Number.isInteger(movieId) || movieId < 1) {
			return fail(400, { message: 'Invalid movie' });
		}

		try {
			const removed = await db
				.delete(movie)
				.where(and(eq(movie.id, movieId), eq(movie.userId, event.locals.user.id)))
				.returning({ id: movie.id });

			if (removed.length === 0) {
				return fail(404, { message: 'Movie not found' });
			}
		} catch (err) {
			console.error('[deleteMovie] delete failed', {
				userId: event.locals.user.id,
				movieId,
				err
			});
			return fail(500, { message: 'Could not remove movie. Please try again.' });
		}
	},
	signOut: async (event) => {
		try {
			await auth.api.signOut({ headers: event.request.headers });
		} catch (err) {
			console.error('[signOut] failed; redirecting anyway', err);
		}
		return redirect(302, '/login');
	}
};
