<script lang="ts">
	import Button from "$lib/ui/button.svelte";
	import { PlusIcon } from "@lucide/svelte";
	import dayjs from "dayjs";

	type Props = {
		initialStreak: dayjs.Dayjs[];
		title: string;
		target: number;
		start: dayjs.Dayjs;
	};

	let { initialStreak, title, target, start }: Props = $props();

	let streak = $state(initialStreak);

	let items = $derived.by(() => {
		const items = Array.from({ length: target }).fill(
			"miss",
			0,
			dayjs().diff(start, "days"),
		);
		for (const date of streak) {
			items[date.diff(start, "days")] = "fill";
		}
		return items;
	});
</script>

<div>
	{title}
	<div class="w-full flex gap-4">
		<div
			class="relative w-full overflow-x-auto grid grid-cols-{target} grid-flow-col gap-1"
		>
			{#each items as item}
				<div
					aria-label="streak"
					data-filled={item}
					class="h-10 min-w-4 data-[filled=fill]:bg-neutral-900 bg-white border border-neutral-300 data-[filled=miss]:bg-neutral-200 transition-all"
				></div>
			{/each}
		</div>
		<Button
			variant="solid"
			onclick={() => {
				streak.push(dayjs());
			}}
			disabled={streak.length
				? dayjs().diff(streak.at(-1), "days") < 1
				: false}
		>
			<PlusIcon strokeWidth={1.4} />
		</Button>
	</div>
</div>
