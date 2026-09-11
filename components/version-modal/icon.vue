<script lang="ts">
import { VU_ICONS } from "./icons";

export default defineNuxtComponent({
  name: "VersionModalIcon",
  props: {
    name: {
      type: String,
      required: true,
    },
  },
  computed: {
    paths(): string {
      return VU_ICONS[this.$props.name] ?? "";
    },
  },
});
</script>

<template>
  <!-- eslint-disable vue/no-v-html
       The path data comes from ./icons.ts, a compile-time constant. No user
       input ever reaches it, so there is nothing here to inject. -->
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    v-html="paths"
  ></svg>
</template>
