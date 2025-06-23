<script lang="ts">
import { Carousel, Navigation, Pagination, Slide } from "vue3-carousel";
import { TestimonialDto } from "~/models/cms/home.dto";
import type {
  CarouselConfig,
  Vue3CarouselRef,
} from "~/models/components/vue3-carousel";

export default defineNuxtComponent({
  components: { Carousel, Slide, Pagination, Navigation },
  props: {
    data: { type: Array as () => TestimonialDto[], required: true },
  },
  setup() {
    const carousel = ref<Vue3CarouselRef | null>(null);

    const settings: CarouselConfig = {
      itemsToShow: 1.5,
      transition: 500,
      snapAlign: "center",
      wrapAround: true,
      breakpoints: {
        768: {
          itemsToShow: 3,
        },
        576: {
          itemsToShow: 2.5,
        },
      },
    };

    return { carousel, settings };
  },
});
</script>

<template>
  <div class="all-center gap-1">
    <NbsIconHomeArrowLeftShort
      style="width: 33px; height: 33px"
      role="button"
      @click="() => carousel?.prev()"
    />
    <div class="flex-1">
      <Carousel v-bind="settings" ref="carousel">
        <Slide v-for="testimonial in $props.data" :key="testimonial.id">
          <div
            class="text-center bg-white shadow-sm p-2 border-0 border-bottom border-black border-5"
            style="max-width: 300px"
          >
            <NuxtImg
              :src="testimonial.imgUrl"
              :alt="testimonial.imgAlt"
              class="w-100 rounded-3 mb-3"
              style="max-width: 300px"
              format="webp"
            />
            <p class="fs-7 fw-bold mb-1">{{ testimonial.name }}</p>
            <p class="fs-8 mb-2">{{ testimonial.title }}</p>
            <p class="fs-9 text-neutral-700">"{{ testimonial.testimony }}"</p>
          </div>
        </Slide>
      </Carousel>
    </div>
    <NbsIconHomeArrowRightShort
      style="width: 33px; height: 33px"
      role="button"
      @click="() => carousel?.next()"
    />
  </div>
</template>

<style lang="scss" scoped>
.carousel__slide {
  padding: 10px;
  transform: rotateY(0) scale(0.9);
  height: 500px;
}
.carousel__slide--active {
  padding: 10px;
  transform: rotateY(0) scale(1.2);
}
</style>
