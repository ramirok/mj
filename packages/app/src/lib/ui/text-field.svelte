<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLInputAttributes } from "svelte/elements";

	type Props = Omit<HTMLInputAttributes, "class"> & {
		suffixElement?: Snippet;
		prefixElement?: Snippet;
	};

	let { prefixElement, suffixElement, ...rest }: Props = $props();
</script>

<div
	class="has-[input:focus-visible]:inset-ring-indigo-400 has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-indigo-300 has-[button]:p-1 p-2 group flex items-center inset-ring inset-ring-neutral-200 transition-all duration-100 hover:inset-ring-neutral-400 bg-white"
	data-textfield={true}
>
	{#if prefixElement}
		<span class="flex items-center relative [&>button]:z-10">
			<div
				class="hidden has-[+button]:block w-px -right-1 mr-px bg-neutral-200 transition-all duration-100 group-hover:bg-neutral-400 h-4/6 absolute"
			></div>
			{@render prefixElement()}
		</span>
	{/if}
	<input {...rest} class="outline-none px-2 w-full" />
	{#if suffixElement}
		<span class="flex items-center relative [&>button]:z-10">
			<div
				class="hidden has-[+button]:block w-px -left-1 mr-px bg-neutral-200 transition-all duration-100 group-hover:bg-neutral-400 h-5/6 absolute"
			></div>
			{@render suffixElement()}
		</span>
	{/if}
</div>
