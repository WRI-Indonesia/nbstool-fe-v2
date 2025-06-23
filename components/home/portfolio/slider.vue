<script lang="ts">
import type { PropType } from "vue";
import ExampleImage from "assets/images/portfolio-example.png";
import { ProjectPortfolioDto } from "@/models/cms/home.dto";

export default defineNuxtComponent({
  props: {
    projects: { type: Array as () => ProjectPortfolioDto[], required: true },
    currentSlide: { type: Number, required: true },
    handleCurrentSlide: {
      type: Function as PropType<(index: number) => void>,
      required: true,
    },
  },
  setup() {
    return {
      ExampleImage,
    };
  },
});
</script>

<template>
  <div class="d-flex flex-lg-column overflow-auto flex-row gap-3">
    <div
      v-for="(project, index) in projects"
      :key="project.id"
      role="button"
      class="rounded-3 text-white min-w-3xs min-w-lg-auto"
      :class="currentSlide === index ? 'shadow-sm' : 'opacity-25'"
      @click="() => handleCurrentSlide(index)"
    >
      <div class="position-relative">
        <div
          class="position-absolute z-1 top-0 end-0 btn btn-sm btn-orange-primary text-white rounded-pill me-2 mt-2"
        >
          Project Tag
        </div>
        <img
          :src="ExampleImage"
          :alt="project.imgAlt"
          class="rounded-top-3 w-100"
        />
      </div>
      <div class="bg-green-primary" style="height: 10px"></div>
      <div class="rounded-bottom-3 bg-green-darker p-2">
        <p class="fs-8 mb-1 fw-normal">{{ project.title }}</p>
      </div>
    </div>
  </div>
</template>
