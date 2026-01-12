<script>
	import Button from "$lib/ui/button.svelte";
	import TextField from "$lib/ui/text-field.svelte";
</script>

<div class="p-4">
	<form class="p-4 space-y-6 max-w-96 mx-auto">
		<p>New Entry</p>
		<TextField placeholder="Name" name="name" autocomplete="off" />
		<Button type="submit" variant="solid" block>Save</Button>
	</form>
</div>
