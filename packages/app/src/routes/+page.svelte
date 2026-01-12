<script lang="ts">
	import { page } from "$app/state";
	import InfiniteStreak from "$lib/components/infinite-streak.svelte";
	import TemporalStreak from "$lib/components/temporal-streak.svelte";
	import dayjs from "dayjs";

	const data = [
		{
			type: "temporal",
			title: "No sugar",
			streak: [
				dayjs().subtract(5, "days"),
				dayjs().subtract(3, "days"),
				dayjs().subtract(2, "days"),
			],
			target: 13,
			start: dayjs().subtract(5, "days"),
		},
		{
			type: "temporal",
			title: " No m*",
			streak: [],
			target: 4,
			start: dayjs().subtract(2, "days"),
		},
		{
			type: "temporal",
			title: "No sugar",
			streak: [
				dayjs().subtract(5, "days"),
				dayjs().subtract(3, "days"),
				dayjs().subtract(2, "days"),
			],
			target: 7,
			start: dayjs().subtract(5, "days"),
		},
		{
			type: "infinite",
			title: "Exercise",
			streak: [
				dayjs().subtract(5, "days"),
				dayjs().subtract(3, "days"),
				dayjs().subtract(2, "days"),
			],
			start: dayjs().subtract(5, "days"),
		},
		{
			type: "infinite",
			title: "Exercise",
			streak: [
				dayjs().subtract(5, "days"),
				dayjs().subtract(4, "days"),
				dayjs().subtract(3, "days"),
				dayjs().subtract(2, "days"),
				dayjs().subtract(1, "days"),
				// dayjs(),
			],
			start: dayjs().subtract(5, "days"),
		},
		{
			type: "infinite",
			title: "Exercise",
			streak: [
				dayjs().subtract(5, "days"),
				dayjs().subtract(3, "days"),
				dayjs().subtract(2, "days"),
				dayjs().subtract(1, "days"),
			],
			start: dayjs().subtract(5, "days"),
		},
	];

	$inspect(page.data);
</script>

<div class="p-4 space-y-6 max-w-7xl mx-auto">
	{#each data as item}
		{#if item.type === "infinite"}
			<InfiniteStreak
				initialStreak={item.streak}
				title={item.title}
				start={item.start}
			/>
		{:else}
			<TemporalStreak
				initialStreak={item.streak}
				title={item.title}
				target={item.target}
				start={item.start}
			/>
		{/if}
	{/each}
</div>
