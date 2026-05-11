<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<h1>Watchlist</h1>

<div class="session-row">
	<p>Signed in as {data.user.email}</p>
	<form class="sign-out-inline plain" method="post" action="?/signOut" use:enhance>
		<button type="submit" class="btn-link">Sign out</button>
	</form>
</div>

<div class="movie-panel">
	{#if form?.message}
		<p class="form-error movie-panel-error">{form.message}</p>
	{/if}
	<form method="post" action="?/addMovie" use:enhance class="add-movie-form plain">
		<label>
			Add a movie
			<span class="add-movie-row">
				<input type="text" name="title" placeholder="Title" autocomplete="off" />
				<button type="submit">Add</button>
			</span>
		</label>
	</form>
	{#if data.movies.length === 0}
		<p class="movie-empty">No movies yet.</p>
	{:else}
		<ul class="movie-list">
			{#each data.movies as m (m.id)}
				<li class="movie-row">
					<span class="movie-title">{m.title}</span>
					<form method="post" action="?/deleteMovie" use:enhance class="movie-delete plain">
						<input type="hidden" name="movieId" value={m.id} />
						<button type="submit" class="btn-delete" aria-label="Remove {m.title} from watchlist">
							Remove
						</button>
					</form>
				</li>
			{/each}
		</ul>
	{/if}
</div>
