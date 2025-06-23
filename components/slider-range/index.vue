<template>
  <div class="w-100 d-flex align-items-center flex-column gap-3">
    <input
      :id="id"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :value="value"
      aria-label="slider-range"
      class="slider"
      :style="{ width: width + '%' }"
      @input="handleChange"
    />
    <div
      class="d-flex justify-content-between"
      :style="{ width: width + 2 + '%' }"
    >
      <div
        v-for="label in labels"
        :key="label"
        style="width: 20px; height: 20px"
      >
        <div class="fs-5 text-bold" style="line-height: 0.1">'</div>
        <div style="line-height: 0.3" class="fs-10">
          {{ label }}
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";

export default defineNuxtComponent({
  name: "SliderRange",
  props: {
    id: { type: String, required: true },
    labels: { type: Array as () => (number | string)[], required: true },
    value: {
      type: [Number, String] as PropType<number | string>,
      required: true,
    },
    onChange: {
      type: Function as PropType<(value: number) => void>,
      required: true,
    },
    min: { type: Number, default: undefined },
    max: { type: Number, default: undefined },
    step: { type: Number, default: undefined },
    width: { type: Number, required: true },
  },
  methods: {
    handleChange(e: Event) {
      this.$props.onChange(Number((e.target as HTMLInputElement).value));
    },
  },
});
</script>

<style lang="scss" scoped>
@import "@/assets/scss/_colors";
.slider {
  -webkit-appearance: none;
  appearance: none;
  border-radius: 5px;
  outline: none;
  margin-bottom: 5px;
  height: 5px;
  cursor: pointer;
  background-color: $neutral-400;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  background-color: $green-darker;
  border-radius: 50%;
  cursor: pointer;
}
</style>
