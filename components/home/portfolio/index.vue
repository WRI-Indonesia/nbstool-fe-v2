<script lang="ts">
import { projectPortfolios } from "~/components/home/portfolio/dummy";

export default defineNuxtComponent({
  data() {
    return {
      currentSlide: 0,
    };
  },
  methods: {
    handleCurrentSlide(index: number) {
      this.$data.currentSlide = index;
    },
  },
  computed: {
    projectPortfolios() {
      return projectPortfolios;
    },
    currentProject() {
      return projectPortfolios[this.$data.currentSlide];
    },
  },
});
</script>

<template>
  <section class="h-md-section bg-green-lighter">
    <div class="container-default">
      <div class="row">
        <div class="col-lg-8 mb-lg-0 mb-4">
          <div>
            <h1>{{ $t("home.projectPortfolioTitle") }}</h1>
            <p>{{ $t("home.projectPortfolioDesc") }}</p>
          </div>
          <HomePortfolioThumbnail :current-project="currentProject" />
        </div>
        <div class="col-lg-4">
          <HomePortfolioSlider
            :projects="projectPortfolios"
            :current-slide="currentSlide"
            :handle-current-slide="handleCurrentSlide"
          />
        </div>
      </div>
    </div>
  </section>
</template>
