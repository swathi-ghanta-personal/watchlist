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

<form method="post" action="?/addMovie" use:enhance>
	<label>
		Add a movie
		<span class="add-movie-row">
			<input type="text" name="title" placeholder="Title" autocomplete="off" />
			<button type="submit">Add</button>
		</span>
	</label>
	{#if form?.message}
		<p class="form-error">{form.message}</p>
	{/if}
	{#if data.movies.length === 0}
		<p class="movie-empty">No movies yet.</p>
	{:else}
		<ul class="movie-list">
			{#each data.movies as m (m.id)}
				<li>{m.title}</li>
			{/each}
		</ul>
	{/if}
</form>
