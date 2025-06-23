<script lang="ts">
import {
  climateProvider,
  natureProvider,
  peopleProvider,
  reselectLocationProvider,
  siteInformationProvider,
  stageProvider,
  type TClimateProvider,
  type TNatureProvider,
  type TPeopleProvider,
  type TReselectLocationProvider,
  type TSiteInformationProvider,
  type TStageProvider,
} from "~/components/map/provider";
import People from "~/components/map/data-analyzer/3-current-condition/people/index.vue";
import Nature from "~/components/map/data-analyzer/3-current-condition/nature/index.vue";
import SiteInformation from "~/components/map/data-analyzer/3-current-condition/site-information/index.vue";
import Climate from "~/components/map/data-analyzer/3-current-condition/climate/index.vue";

export default defineNuxtComponent({
  components: {
    People,
    SiteInformation,
    Climate,
    Nature,
  },
  setup() {
    const injectedStage = inject<TStageProvider>(stageProvider);
    const reselectLocation = inject<TReselectLocationProvider>(
      reselectLocationProvider,
    );
    const injectedNature = inject<TNatureProvider>(natureProvider);
    const injectedPeople =
      inject<TPeopleProvider<PeopleGeneralDto>>(peopleProvider);
    const injectedClimate = inject<TClimateProvider>(climateProvider);
    const injectedSiteInformation = inject<TSiteInformationProvider>(
      siteInformationProvider,
    );

    return {
      injectedStage,
      reselectLocation,
      injectedNature,
      injectedPeople,
      injectedClimate,
      injectedSiteInformation,
    };
  },
  methods: {
    showDetailModal() {
      // Create the button element
      const button = document.createElement("button");
      button.setAttribute("type", "button");
      button.setAttribute("class", "d-none"); // Add 'd-none' class
      button.setAttribute("data-bs-toggle", "modal");
      button.setAttribute("data-bs-target", "#currentConditionDetailModal");

      // Add an event listener to click the button
      button.addEventListener("click", () => {
        // Remove the button from the "__nuxt" container
        const container = document.getElementById("__nuxt") as HTMLElement;
        container.removeChild(button);
      });

      // Append the button to the "__nuxt" container
      const container = document.getElementById("__nuxt") as HTMLElement;
      container.appendChild(button);

      // Programmatically trigger a click event on the button
      button.click();
    },
  },
  computed: {
    isShowDetailButton(): boolean {
      return (
        !!this.injectedPeople?.get() &&
        !!this.injectedNature?.get() &&
        !!this.injectedClimate?.get() &&
        !!this.injectedSiteInformation?.get()
      );
    },
  },
});
</script>

<template>
  <section
    id="accordionCurrentCondition"
    class="accordion border-0 mb-3 fade-transition"
  >
    <div class="accordion-item border-0">
      <button
        class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
        data-bs-toggle="collapse"
        data-bs-target="#accordionCurrentConditionSiteInformation"
        aria-expanded="false"
      >
        {{ $t("dataAnalyzer.currentCondition.SI1") }}
      </button>
      <div
        id="accordionCurrentConditionSiteInformation"
        class="accordion-collapse collapse pt-2"
      >
        <SiteInformation />
      </div>
      <hr class="my-2" />
    </div>
    <div class="accordion-item border-0">
      <button
        class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
        data-bs-toggle="collapse"
        data-bs-target="#accordionCurrentConditionNature"
        aria-expanded="false"
      >
        {{ $t("dataAnalyzer.currentCondition.N1") }}
      </button>
      <div
        id="accordionCurrentConditionNature"
        class="accordion-collapse collapse pt-2"
      >
        <Nature />
      </div>
      <hr class="my-2" />
    </div>
    <div class="accordion-item border-0">
      <button
        class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
        data-bs-toggle="collapse"
        data-bs-target="#accordionCurrentConditionClimate"
        aria-expanded="false"
      >
        {{ $t("dataAnalyzer.currentCondition.C1") }}
      </button>
      <div
        id="accordionCurrentConditionClimate"
        class="accordion-collapse collapse pt-2"
      >
        <Climate />
      </div>
      <hr class="my-2" />
    </div>
    <div class="accordion-item border-0">
      <button
        class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
        data-bs-toggle="collapse"
        data-bs-target="#accordionCurrentConditionPeople"
        aria-expanded="false"
      >
        {{ $t("dataAnalyzer.currentCondition.P1") }}
      </button>
      <div
        id="accordionCurrentConditionPeople"
        class="accordion-collapse collapse pt-2"
      >
        <People />
      </div>
      <hr class="my-2" />
    </div>
  </section>
  <button
    class="btn btn-sm btn-outline-green-primary w-100 rounded-pill mb-2"
    @click="reselectLocation"
  >
    {{ $t("dataAnalyzer.drawPolygon.DP7") }}
    <NbsIconMapRefresh style="width: 18px; height: 18px" />
  </button>
  <button
    :disabled="!isShowDetailButton"
    :class="isShowDetailButton ? 'btn-neutral-500' : ''"
    class="btn btn-sm btn-green-primary w-100 rounded-pill mb-2"
    @click="injectedStage?.set(4)"
  >
    {{ $t("dataAnalyzer.currentCondition.O2") }}
    <NbsIconDataAnalyzerDoubleChevron style="width: 13px; height: 13px" />
  </button>
  <button
    :disabled="!isShowDetailButton"
    :class="isShowDetailButton ? 'btn-neutral-500' : ''"
    class="position-sticky btn btn-green-darker rounded-pill btn-sm shadow text-white z-1000 px-3"
    style="left: 180px; bottom: 0"
    @click="showDetailModal"
  >
    {{ $t("dataAnalyzer.currentCondition.O3") }}
    <NbsIconDataAnalyzerArrowTopRight style="width: 25px; height: 25px" />
  </button>
</template>

<style lang="scss" scoped>
.accordion-button:focus {
  box-shadow: none;
}
</style>
