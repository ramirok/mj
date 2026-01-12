<script lang="ts">
  import type { HTMLAnchorAttributes } from "svelte/elements";
  import { buttonStyles, type ButtonVariants } from "./button.svelte";

  interface LinkButtonProps
    extends Omit<HTMLAnchorAttributes, "class">,
      ButtonVariants {}

  let { variant, size, bold, block, children, ...rest }: LinkButtonProps =
    $props();
</script>

<a
  {...rest}
  class={buttonStyles({
    variant: variant,
    size: size,
    bold: bold,
    block: block,
  })}
>
  {@render children!()}
</a>
