<script lang="ts">
	import { enhance } from '$app/forms';
	import { Plus, X } from 'lucide-svelte';
	import { toSmartTypography } from '$lib/smartTypography';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<h1>Watchlist</h1>

<div class="session-row">
	<p class="session-meta">You’re signed in as {data.user.email}</p>
	<form class="sign-out-inline plain" method="post" action="?/signOut" use:enhance>
		<button type="submit" class="btn-link">Sign out</button>
	</form>
</div>

<div class="movie-panel">
	{#if data.loadError}
		<p class="form-error movie-panel-error">{data.loadError}</p>
	{/if}
	{#if form?.message}
		<p class="form-error movie-panel-error">{form.message}</p>
	{/if}
	<form method="post" action="?/addMovie" use:enhance class="add-movie-form plain">
		<label>
			Add a movie
			<span class="add-movie-row">
				<input type="text" name="title" placeholder="Title" autocomplete="off" />
				<button type="submit" aria-label="Add movie">
					<Plus size={18} aria-hidden="true" />
					<span class="sr-only">Add</span>
				</button>
			</span>
		</label>
	</form>
	{#if data.movies.length === 0}
		<p class="movie-empty">No movies yet.</p>
	{:else}
		<ul class="movie-list">
			{#each data.movies as m (m.id)}
				<li class="movie-row">
					<span class="movie-title">{toSmartTypography(m.title)}</span>
					<form method="post" action="?/deleteMovie" use:enhance class="movie-delete plain">
						<input type="hidden" name="movieId" value={m.id} />
						<button
							type="submit"
							class="btn-delete"
							aria-label="Remove {toSmartTypography(m.title)} from watchlist"
							title="Remove"
						>
							<X size={17} strokeWidth={1.75} aria-hidden="true" />
						</button>
					</form>
				</li>
			{/each}
		</ul>
	{/if}
</div>
