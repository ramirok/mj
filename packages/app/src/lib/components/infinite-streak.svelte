<script lang="ts">
	import Button from "$lib/ui/button.svelte";
	import { ChevronDown, PlusIcon, ZapIcon } from "@lucide/svelte";
	import { slide } from "svelte/transition";
	import { differenceInDays } from "date-fns";
	import Calendar from "./calendar.svelte";

	type Props = {
		initialStreak: Date[];
		title: string;
		start: Date;
	};

	let { initialStreak, title, start }: Props = $props();

	const today = new Date();

	let streak = $state(initialStreak);

	let items = $derived.by(() => {
		const elapsedDays = differenceInDays(today, start);
		const items = Array.from({
			length: elapsedDays > 20 ? elapsedDays : 20,
		}).fill("miss", 0, differenceInDays(today, start));
		for (const date of streak) {
			items[differenceInDays(date, start)] = "fill";
		}
		return items;
	});

	let count = $derived.by(() => {
		const lastFill = items.lastIndexOf("fill");
		const lastMiss = items.lastIndexOf("miss");
		if (lastFill > lastMiss) {
			return lastFill - lastMiss;
		}
		return 0;
	});

	let expanded = $state(false);

	function getBoxStyles(count: number) {
		if (count >= 60) {
			return "bg-neutral-900 text-white";
		}
		if (count >= 30) {
			return "bg-neutral-200 border border-neutral-300";
		}
		return "bg-white border border-neutral-300";
	}
	function getIconStyles(count: number) {
		if (count >= 60) {
			return "stroke-white fill-white";
		}
		return "";
	}
</script>

<div>
	{title}
	<div class="w-full flex gap-2 md:gap-4">
		<div
			class="relative w-full overflow-x-auto grid grid-flow-col gap-1"
		>
			{#each items as item}
				<div
					aria-label="streak"
					data-filled={item}
					class="h-10 min-w-4 data-[filled=fill]:bg-neutral-900 bg-white border border-neutral-300 data-[filled=miss]:bg-neutral-200 transition-all"
				></div>
			{/each}
		</div>

		{@render StreakCount(count)}
		<div class="h-10 inline-flex gap-2 md:gap-4">
			<Button
				variant="solid"
				onclick={() => {
					streak.push(today);
				}}
				disabled={streak.length
					? differenceInDays(
							today,
							streak.at(-1)!,
						) < 1
					: false}
			>
				<PlusIcon strokeWidth={1.4} />
			</Button>
			<Button
				size="small"
				onclick={() => {
					expanded = !expanded;
				}}
			>
				<ChevronDown
					strokeWidth={1.4}
					class="{expanded
						? 'rotate-180'
						: ''} transition-all"
				/>
			</Button>
		</div>
	</div>

	{#if expanded}
		<div
			transition:slide
			class="mt-2 p-2 bg-white border-neutral-200 ring ring-inset ring-neutral-200"
		>
			CALENDARIO mas cosas edit start date
			<Calendar
				events={[{ date: new Date(), title: "test" }]}
			/>
		</div>
	{/if}
</div>

{#snippet StreakCount(count: number)}
	<div
		class="{getBoxStyles(
			count,
		)} font-mono h-10 px-2 flex items-center justify-center"
	>
		{count}
		<ZapIcon
			strokeWidth={1.4}
			size={14}
			class="{getIconStyles(count)} ml-1"
		/>
	</div>
{/snippet}
