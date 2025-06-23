<script lang="ts">
import type { PropType } from "vue";

type Line = { left: number; width: number };
export default defineNuxtComponent({
  props: {
    id: { type: String, required: true },
    currentTab: { type: Number, required: true },
    handleCurrentTab: {
      type: Function as PropType<(idx: number) => void>,
      required: true,
    },
    bgColor: { type: String, default: "transparent" },
    textColor: { type: String, default: "white" },
    highlightColor: {
      type: String,
      default: (props: { textColor: String }) => props.textColor,
    },
    labels: { type: Array as () => String[], required: true },
    fontSize: { type: Number, default: 6 },
  },
  data() {
    return {
      line: { left: 0, width: 0 } as Line,
      lineTemp: null as Line | null,
    };
  },
  methods: {
    onTabClick(evt: Event, idx: number) {
      this.$props.handleCurrentTab(idx);
      const tab = evt.target as HTMLButtonElement;
      this.$data.line = {
        left: tab.offsetLeft,
        width: tab.clientWidth,
      };
    },
    handleLineSize(idx: string | number) {
      const tab = document.getElementById(`tab-${this.$props.id}-${idx}`);
      if (tab) {
        this.$data.line = {
          left: tab.offsetLeft,
          width: tab.clientWidth,
        };
      }
    },
    handleActiveTabClass(idx: number): string {
      const { textColor, currentTab, fontSize, bgColor, highlightColor } =
        this.$props;
      return `${currentTab === idx ? `fw-bold text-${highlightColor}` : `text-opacity-50 text-${textColor}`}
      bg-${bgColor} fs-${fontSize}`;
    },
  },
  computed: {
    lineStyles(): Line {
      return this.$data.lineTemp === null ? this.line : this.$data.lineTemp;
    },
  },
  watch: {
    currentTab: function (newVal) {
      this.handleLineSize(newVal);
    },
  },
  mounted() {
    this.handleLineSize(this.currentTab || 0);
    window.addEventListener("resize", () =>
      this.handleLineSize(this.currentTab),
    );
  },
  unmounted() {
    window.removeEventListener("resize", () =>
      this.handleLineSize(this.currentTab),
    );
  },
});
</script>

<template>
  <div class="position-relative">
    <div class="d-flex gap-3 justify-content-between w-100 overflow-auto pb-2">
      <button
        v-for="(label, idx) in labels"
        :id="`tab-${$props.id}-${idx}`"
        :key="`tab-${$props.id}-${idx}`"
        class="border-0 bg-transparent flex-1"
        :class="handleActiveTabClass(idx)"
        style="white-space: nowrap"
        @click="(evt) => onTabClick(evt, idx)"
      >
        {{ label }}
      </button>
    </div>
    <hr class="my-0 border-2" />
    <div
      class="line"
      :class="`bg-${$props.highlightColor}`"
      :style="{
        left: `${lineStyles.left}px`,
        width: `${lineStyles.width}px`,
      }"
      style="margin-top: -2px"
    />
  </div>
</template>

<style lang="scss" scoped>
.line {
  position: absolute;
  bottom: -10;
  transition:
    left 0.5s ease-in-out,
    width 0.5s 0.1s;
  height: 3px;
  left: 0;
  pointer-events: none;
}
</style>
