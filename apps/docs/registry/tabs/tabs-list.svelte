<script lang="ts">
  import type { Snippet } from "svelte";
  import { cn } from "../lib/utils";
  import { tabsList } from "./tabs.tv";
  import { getTabKeyTarget } from "./tabs-machine.vanilla";

  type Props = {
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  };

  let { class: className, children, ...rest }: Props = $props();

  // Automatic activation: arrow/Home/End move focus and click the target tab.
  function onkeydown(e: KeyboardEvent & { currentTarget: HTMLElement }) {
    (rest.onkeydown as ((e: KeyboardEvent) => void) | undefined)?.(e);
    if (e.defaultPrevented) return;
    const tabs = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled)'));
    const current = tabs.findIndex((t) => t === document.activeElement);
    const next = current < 0 ? null : getTabKeyTarget(e.key, current, tabs.length);
    if (next === null) return;
    e.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  }
</script>

<div role="tablist" class={cn(tabsList(), className)} {...rest} {onkeydown}>
  {@render children?.()}
</div>
