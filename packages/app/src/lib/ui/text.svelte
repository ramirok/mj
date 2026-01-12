<script lang="ts">
  import { cva, type VariantProps } from "class-variance-authority";
  import type { Snippet } from "svelte";
  const textStyles = cva("", {
    variants: {
      secondary: { true: "text-neutral-600" },
      size: {
        small: "text-sm",
        default: "",
        large: "text-lg",
      },
      weight: { medium: "font-medium" },
    },
    defaultVariants: { size: "default" },
  });

  type TextVariants = VariantProps<typeof textStyles>;

  interface TextProps extends TextVariants {
    as?: "span" | "h1" | "h2" | "h3";
    children: Snippet;
  }

  let { secondary, size, children, as }: TextProps = $props();

  const tag = as || "span";
</script>

<svelte:element this={tag} class={textStyles({ secondary, size })}>
  {@render children()}
</svelte:element>
