<script module lang="ts">
	export const buttonStyles = cva(
		"inline-flex gap-1 md:gap-2 items-center transition-all duration-100 whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-offset-1 focus-visible:ring-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed not-disabled:active:scale-95",
		{
			variants: {
				variant: {
					solid: "bg-neutral-800 not-disabled:hover:bg-black text-white",
					soft: "bg-neutral-200 not-disabled:hover:bg-neutral-400",
					outline: "bg-white not-disabled:hover:bg-neutral-200 inset-ring inset-ring-neutral-200 not-disabled:hover:inset-ring-neutral-400",
					text: "bg-transparent not-disabled:hover:bg-neutral-200",
				},
				size: {
					small: "p-0.5 px-1.5 md:p-1 md:px-2",
					default: "p-1.5 px-2.5 md:p-2 md:px-3",
				},
				bold: {
					true: "font-medium",
				},
				block: {
					true: "w-full justify-center",
				},
			},
			defaultVariants: {
				variant: "outline",
				size: "default",
				bold: true,
			},
		},
	);
	export type ButtonVariants = VariantProps<typeof buttonStyles>;
</script>

<script lang="ts">
	import { cva, type VariantProps } from "class-variance-authority";
	import type { HTMLButtonAttributes } from "svelte/elements";

	interface ButtonProps
		extends Omit<HTMLButtonAttributes, "class">,
			ButtonVariants {}

	let { variant, size, bold, block, children, ...rest }: ButtonProps =
		$props();
</script>

<button
	{...rest}
	class={buttonStyles({
		variant,
		size,
		bold,
		block,
	})}
>
	{@render children!()}
</button>
