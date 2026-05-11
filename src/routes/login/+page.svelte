<script lang="ts">
	import { enhance } from '$app/forms';
	import { LogIn, UserPlus } from 'lucide-svelte';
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
	<div class="form-actions">
		<button type="submit" class="btn-with-icon">
			<LogIn size={18} aria-hidden="true" />
			Login
		</button>
		<button class="secondary btn-with-icon" type="submit" formaction="?/signUpEmail">
			<UserPlus size={18} aria-hidden="true" />
			Register
		</button>
	</div>
</form>
{#if form?.message}
	<p class="form-error">{form.message}</p>
{/if}
