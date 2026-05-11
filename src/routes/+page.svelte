<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<h1>Watchlist</h1>
<p>Signed in as {data.user.email}</p>

<form method="post" action="?/addMovie" use:enhance>
	<label>
		Add a movie
		<input type="text" name="title" placeholder="Title" autocomplete="off" />
	</label>
	<button type="submit">Add</button>
</form>
{#if form?.message}
	<p style="color: red">{form.message}</p>
{/if}

{#if data.movies.length === 0}
	<p>No movies yet.</p>
{:else}
	<ul>
		{#each data.movies as m (m.id)}
			<li>{m.title}</li>
		{/each}
	</ul>
{/if}

<form method="post" action="?/signOut" use:enhance>
	<button type="submit">Sign out</button>
</form>
