<script lang="ts">
	import { ArchiveIcon, CirclePlusIcon, HomeIcon } from "@lucide/svelte";
	import { page } from "$app/state";
	import "../app.css";
	import "@fontsource-variable/roboto-flex";
	import { afterNavigate } from "$app/navigation";

	let { children } = $props();

	const links = [
		{ label: "archive", href: "/archive", icon: ArchiveIcon },
		{ label: "home", href: "/", icon: HomeIcon },
		{ label: "new", href: "/new", icon: CirclePlusIcon },
	];

	let lastFocued = $state<HTMLAnchorElement | null>(null);
	afterNavigate(() => {
		lastFocued?.focus();
	});
</script>

<div id="bg"></div>
{@render children()}

<div
	class="bg-white fixed sm:left-1/2 sm:-translate-x-1/2 sm:shadow bottom-0 sm:bottom-2 border-t sm:border border-neutral-400 w-full sm:w-min flex justify-evenly sm:justify-between px-1 items-center p-1 gap-1"
>
	{#each links as link}
		<a
			onfocusin={(event) => {
				lastFocued = event.currentTarget;
			}}
			href={link.href}
			class="{page.route.id === link.href
				? 'bg-neutral-900 text-white focus-visible:ring-offset-1'
				: 'hover:bg-neutral-200 focus-visible:ring-inset focus-visible:ring-offset-0'} w-1/3 active:bg-neutral-400 transition-all py-2 px-6 flex justify-center outline-none focus-visible:ring-3 focus-visible:ring-indigo-400"
		>
			<link.icon strokeWidth={1.4} />
		</a>
	{/each}
</div>

<style>
	#bg {
		position: absolute;
		inset: 0;
		z-index: -1;
		background-color: #ffffff;
		background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Cpath fill='%23454445' fill-opacity='.2' d='M1 3h1v1H1V3zm2-2h1v1H3V1z'%3E%3C/path%3E%3C/svg%3E");
	}
</style>
