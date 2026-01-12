<script lang="ts">
	type Props = {
		legend: string;
		items: string[];
	};
	let { legend, items }: Props = $props();
</script>

<fieldset>
	<legend>{legend}</legend>
	<div
		class="has-focus-visible:ring-3 has-focus-visible:ring-offset-1 has-focus-visible:ring-indigo-400 py-1 pl-2"
	>
		{#each items as item}
			<div class="flex items-center gap-2">
				<input
					class="appearance-none size-4 bg-white border-1 border-neutral-700 transition-all outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 checked:border-5"
					type="radio"
					id={item.toLowerCase()}
					name="type"
					value={item.toLowerCase()}
					checked
				/>
				<label for={item.toLowerCase()}>{item}</label>
			</div>
		{/each}
	</div>
</fieldset>
