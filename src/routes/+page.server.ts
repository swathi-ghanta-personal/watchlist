import { fail, redirect } from '@sveltejs/kit';
import { and, desc, eq } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';
import { auth } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { movie } from '$lib/server/db/schema';
import { toSmartTypography } from '$lib/smartTypography';

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		redirect(302, '/login');
	}

	const movies = await db
		.select()
		.from(movie)
		.where(eq(movie.userId, event.locals.user.id))
		.orderBy(desc(movie.createdAt));

	return { user: event.locals.user, movies };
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

		await db.insert(movie).values({
			userId: event.locals.user.id,
			title: toSmartTypography(title)
		});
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

		const removed = await db
			.delete(movie)
			.where(and(eq(movie.id, movieId), eq(movie.userId, event.locals.user.id)))
			.returning({ id: movie.id });

		if (removed.length === 0) {
			return fail(404, { message: 'Movie not found' });
		}
	},
	signOut: async (event) => {
		await auth.api.signOut({
			headers: event.request.headers
		});
		return redirect(302, '/login');
	}
};
