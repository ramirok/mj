<script lang="ts">
	import Button from "$lib/ui/button.svelte";
	import Text from "$lib/ui/text.svelte";
	import { ChevronLeftIcon, ChevronRightIcon } from "@lucide/svelte";
	import type { Snippet } from "svelte";

	type Props = {
		events: { date: Date; title: string; children?: Snippet }[];
	};
	let { events = [] }: Props = $props();

	let currentDate = $state(new Date());

	const monthName = $derived(
		currentDate.toLocaleString("default", { month: "long" }),
	);

	const year = $derived(currentDate.getFullYear());

	const firstDayOfMonth = $derived(
		new Date(
			currentDate.getFullYear(),
			currentDate.getMonth(),
			1,
		).getDay(),
	);

	const daysInMonth = $derived(
		new Date(
			currentDate.getFullYear(),
			currentDate.getMonth() + 1,
			0,
		).getDate(),
	);

	const calendarGrid = $derived.by(() => {
		const grid: (number | null)[][] = [];
		let week: (number | null)[] = [];
		let dayCounter = 1;

		for (let i = 0; i < firstDayOfMonth; i++) {
			week.push(null);
		}

		while (dayCounter <= daysInMonth) {
			if (week.length === 7) {
				grid.push(week);
				week = [];
			}
			week.push(dayCounter);
			dayCounter++;
		}

		while (week.length < 7) {
			week.push(null);
		}
		grid.push(week);

		return grid;
	});

	// A map to quickly look up events for a given day.
	const eventsByDay = $derived.by(() => {
		const map = new Map<
			number,
			{ title: string; children?: Snippet }[]
		>();
		for (const event of events) {
			if (
				event.date.getMonth() ===
					currentDate.getMonth() &&
				event.date.getFullYear() ===
					currentDate.getFullYear()
			) {
				const day = event.date.getDate();
				if (!map.has(day)) {
					map.set(day, []);
				}
				map.get(day)!.push({
					title: event.title,
					children: event.children,
				});
			}
		}
		return map;
	});

	// --- FUNCTIONS ---
	function goToPreviousMonth() {
		currentDate.setMonth(currentDate.getMonth() - 1);
		currentDate = new Date(currentDate); // TODO: check if this is necessary
	}

	function goToNextMonth() {
		currentDate.setMonth(currentDate.getMonth() + 1);
		currentDate = new Date(currentDate); // TODO: check if this is necessary
	}

	function isToday(day: number | null) {
		if (day === null) return false;
		const today = new Date();
		return (
			day === today.getDate() &&
			currentDate.getMonth() === today.getMonth() &&
			currentDate.getFullYear() === today.getFullYear()
		);
	}
</script>

<div class="p-2">
	<div class="flex justify-between items-center mb-2">
		<Button size="small" onclick={goToPreviousMonth}
			><ChevronLeftIcon strokeWidth={1.4} /></Button
		>
		<Text size="large" as="h2">{monthName} {year}</Text>
		<Button size="small" onclick={goToNextMonth}
			><ChevronRightIcon strokeWidth={1.4} /></Button
		>
	</div>

	<div class="grid grid-cols-7 gap-1 font-bold text-center mb-2">
		<div>Sun</div>
		<div>Mon</div>
		<div>Tue</div>
		<div>Wed</div>
		<div>Thu</div>
		<div>Fri</div>
		<div>Sat</div>
	</div>

	<div class="grid grid-cols-7 gap-1">
		{#each calendarGrid as week}
			{#each week as day}
				<div
					class="border border-neutral-200 min-h-10 md:min-h-20 p-1 data-[today=true]:bg-neutral-200 data-[not-in-month=true]:bg-neutral-200"
					data-today={isToday(day)}
					data-not-in-month={day === null}
				>
					{#if day !== null}
						<div
							class="text-right font-medium text-sm"
						>
							{day}
						</div>
						{@const events =
							eventsByDay.get(day)}
						{#if events}
							<div>
								{#each events as event}
									<div>
										{#if event.children}
											{@render event.children()}
										{:else}
											{event.title}
										{/if}
									</div>
								{/each}
							</div>
						{/if}
					{/if}
				</div>
			{/each}
		{/each}
	</div>
</div>
