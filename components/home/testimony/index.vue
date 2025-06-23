<script lang="ts">
import { TestimonialDto } from "~/models/cms/home.dto";

export default defineNuxtComponent({
  computed: {
    testimonials() {
      const array: TestimonialDto[] = [];
      for (const data of Object.values(toRaw(this.$tm("home.testimonials")))) {
        array.push(data as TestimonialDto);
      }
      return array;
    },
  },
});
</script>

<template>
  <section class="h-sm-section text-center bg-neutral-100">
    <div class="container-default">
      <p class="fw-light fs-8">{{ $t("home.testimonialTitle") }}</p>
      <h1 class="mb-3">{{ $t("home.testimonialSubTitle") }}</h1>
      <p class="text-green-primary fw-light mb-4 max-w-xs w-100 mx-auto fs-7">
        {{ $t("home.testimonialDesc") }}
      </p>
      <HomeTestimonySlider :data="testimonials" />
    </div>
  </section>
</template>
