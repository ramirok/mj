<script lang="ts">
  //   import sprite from "sprite.svg";

  type IconProps = {
    id: (typeof icons)[number];
    size?: keyof (typeof variants)["size"];
    class?: string;
  };

  let props: IconProps = $props();

  const icons = [
    "logo",
    "user",
    "search",
    "loader",
    "login",
    "image",
    "chat",
    "star",
    "email",
    "chevron-down",
  ] as const;

  const variants = {
    size: {
      default: "h-6 w-6",
      small: "h-5 w-5",
      xs: "h-4 w-4",
    },
  };
</script>

<svg
  viewBox="0 0 24 24"
  class={`${variants.size[props.size || "default"]} ${
    props.class || ""
  } text-neutral-700`}
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <use href={`/sprite.svg#${props.id}`} />
</svg>
