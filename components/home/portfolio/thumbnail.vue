<script lang="ts">
import ExampleImage from "assets/images/portfolio-example.png";
import type { ProjectPortfolioDto } from "~/models/cms/home.dto";

export default defineNuxtComponent({
  props: {
    currentProject: {
      type: Object as () => ProjectPortfolioDto,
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
  <div class="max-w-xs mx-auto w-100">
    <div class="row gx-0 fs-9">
      <div
        class="offset-sm-4 col-sm-8 rounded-top-3 bg-white"
        style="height: 20px"
      ></div>
      <div class="col-sm-7 position-relative">
        <div
          class="position-absolute bg-green-primary end-0 d-none d-sm-block"
          style="height: 106%; top: -3%; width: 8px"
        ></div>
        <img
          :src="ExampleImage"
          :alt="currentProject.imgAlt"
          class="w-100 h-100 rounded-thumbnail"
        />
      </div>
      <div class="col-sm-5 bg-white">
        <h3 class="bg-green-darker text-white p-3">
          {{ currentProject.title }}
        </h3>
        <div class="p-3 pb-sm-3 pb-0 d-flex flex-column gap-1">
          <h6 class="fs-8">ABOUT</h6>
          <p class="mb-1">{{ currentProject.about }}</p>
          <h6 class="fs-8">PROJECT DURATION</h6>
          <p class="mb-1">
            {{ currentProject.startDate }} -
            {{ currentProject.endDate }}
          </p>
          <h6 class="fs-8">ORGANIZER</h6>
          <p class="mb-1">{{ currentProject.organizer }}</p>
        </div>
      </div>
      <div class="offset-sm-4 col-sm-8 rounded-bottom-3 bg-white">
        <p class="p-3 pt-sm-3 pt-0">{{ currentProject.description }}</p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.rounded-thumbnail {
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
}

@media (min-width: 576px) {
  .rounded-thumbnail {
    border-bottom-left-radius: var(--bs-border-radius);
    border-top-left-radius: var(--bs-border-radius);
  }
}
</style>
