<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<h1>Login</h1>
<form method="post" action="?/signInEmail" use:enhance>
	<label>
		Email
		<input type="email" name="email" autocomplete="email" />
	</label>
	<label>
		Password
		<input type="password" name="password" autocomplete="current-password" />
	</label>
	<label>
		Name (for registration)
		<input name="name" autocomplete="name" />
	</label>
	<button type="submit">Login</button>
	<button type="submit" formaction="?/signUpEmail">Register</button>
</form>
{#if form?.message}
	<p style="color: red">{form.message}</p>
{/if}
