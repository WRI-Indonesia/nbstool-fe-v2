<script lang="ts">
import { Slide, Carousel } from "vue3-carousel";
import { OverviewFeatureDto } from "~/models/cms/home.dto";
import type {
  CarouselConfig,
  Vue3CarouselRef,
} from "~/models/components/vue3-carousel";

export default defineNuxtComponent({
  components: { Slide, Carousel },
  setup() {
    const carousel = ref<Vue3CarouselRef | null>(null);

    const settings: CarouselConfig = {
      itemsToShow: 1.5,
      itemsToScroll: 1,
      transition: 500,
      snapAlign: "start",
      wrapAround: false,
    };
    return { settings, carousel };
  },
  data() {
    return {
      currentTab: 0,
      vidArr: [
        ["/a1.avif", "/a2.avif", "/a33.avif"],
        ["/b2.avif", "/b1.avif"],
        ["/c1.avif", "/c2.avif", "/c3.avif"],
      ],
    };
  },
  methods: {
    handleCurrentTab(index: number) {
      this.$data.currentTab = index;
      this.carousel?.slideTo(0);
    },
  },
  computed: {
    labels() {
      const array: string[] = [];
      for (const idx in this.$tm("home.overviews") as []) {
        array.push(this.$t(`home.overviews[${idx}].title`));
      }
      return array;
    },
    features() {
      const array: OverviewFeatureDto[][] = [];
      for (const x in this.$tm("home.overviews") as []) {
        array.push(
          Object.values(
            toRaw(this.$tm(`home.overviews[${x}].features`)),
          ) as OverviewFeatureDto[],
        );
      }
      return array[this.$data.currentTab];
    },
    currentSlide() {
      return Math.ceil(this.carousel?.data.currentSlide.value ?? 0);
    },
  },
});
</script>

<template>
  <section class="bg-overview h-md-section text-white">
    <div class="container-default">
      <div class="d-flex gap-3 justify-content-between align-items-center">
        <h1 class="mb-3">{{ $t("home.overviewTitle") }}</h1>
        <button
          class="btn btn-sm btn-neutral-100 rounded-pill fs-8"
          @click="navigateTo('/walkthrough')"
        >
          {{ $t("home.walkthroughBtnTitle") }}
        </button>
      </div>

      <TabSlider
        id="tab-overview"
        :labels="labels"
        :handle-current-tab="(idx: number) => handleCurrentTab(idx)"
        :current-tab="currentTab"
      />
      <p class="max-w-xs mt-4 fs-7 mb-4">
        {{ $t(`home.overviews[${currentTab}].description`) }}
      </p>
      <div class="container-default p-0">
        <!-- ITEMS -->
        <Carousel v-bind="settings" ref="carousel">
          <Slide
            v-for="(feature, index) in features"
            :key="feature.id"
            class="px-3"
          >
            <div class="row gx-0 bg-card rounded-3">
              <div class="col-md-6 position-relative">
                <div
                  class="position-absolute z-1 btn btn-sm btn-green-primary rounded-pill ms-2 mt-2"
                >
                  {{ feature.tag }}
                </div>
                <img
                  :src="vidArr[currentTab][index]"
                  :alt="feature.imgAlt"
                  class="rounded-start-3 w-100 h-100 ratio-1x1 ratio"
                  loading="lazy"
                />
              </div>
              <div class="col-md-6">
                <div class="d-flex flex-column h-100 text-start">
                  <div
                    class="bg-black p-4"
                    style="border-top-right-radius: var(--bs-border-radius)"
                  >
                    <p class="fs-4 fw-semibold">{{ feature.title }}</p>
                  </div>
                  <div
                    class="d-flex flex-column justify-content-between p-4 flex-1"
                  >
                    <p class="fw-light fs-8 text-neutral-300">
                      {{ feature.description }}
                    </p>
                    <div class="d-flex justify-content-end">
                      <NbsIconHomeArrowRight
                        role="button"
                        style="width: 35px; height: 35px"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Slide>
        </Carousel>
      </div>

      <!-- NAVIGATION -->
      <div
        class="d-flex flex-column flex-sm-row justify-content-between mt-4 align-items-center px-3 gap-3"
      >
        <div class="d-flex gap-1 align-items-center">
          <button
            v-for="(feature, idx) in features"
            :key="feature.title + idx"
            class="border-0 btn rounded-1 btn-light p-0"
            style="height: 5px; width: 80px"
            :class="currentSlide === idx ? '' : 'opacity-50'"
            :style="{ height: currentSlide === idx ? '5px' : '3px' }"
            @click="() => carousel?.slideTo(idx)"
            aria-label="Carousel Slider"
          ></button>
        </div>
        <div class="d-flex gap-3">
          <NbsIconHomeChevronLeft
            role="button"
            style="width: 35px; height: 35px"
            :disabled="currentSlide === 0"
            @click="() => carousel?.prev()"
            aria-label="Carousel Previous Slide"
          />
          <NbsIconHomeChevronRight
            role="button"
            style="width: 35px; height: 35px"
            :disabled="currentSlide === features.length - 1"
            @click="() => carousel?.next()"
            aria-label="Carousel Next Slide"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.bg-overview {
  background-image: url("/daun-abdan.jpg");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}
.bg-card {
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(21.5px);
}
</style>
