<script lang="ts">
import {
  TIsShowDataAnalyzerProvider,
  isShowDataAnalyzerProvider,
  stageProvider,
  climateProvider,
  natureProvider,
  peopleProvider,
  siteInformationProvider,
  type TStageProvider,
  type TClimateProvider,
  type TNatureProvider,
  type TPeopleProvider,
  type TSiteInformationProvider,
} from "~/components/map/provider";

export default defineNuxtComponent({
  setup() {
    const injectedStage = inject<TStageProvider>(stageProvider);
    const injectedIsShowDataAnalyzer = inject<TIsShowDataAnalyzerProvider>(
      isShowDataAnalyzerProvider,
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
      injectedIsShowDataAnalyzer,
      injectedNature,
      injectedPeople,
      injectedClimate,
      injectedSiteInformation,
    };
  },
  data() {
    return {
      step2Condition: "draw" as "draw" | "upload",
      show: true,
    };
  },
  methods: {
    handleDrawStage2() {
      this.step2Condition = "draw";
    },
    handleUploadStage2() {
      this.step2Condition = "upload";
    },
  },
  computed: {
    labels(): string[] {
      return ["Current Condition Data", "Benefit Data"];
    },
    currentStage(): number {
      return this.injectedStage?.get() ?? 0;
    },
    isShowBenefit(): boolean {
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
    id="data-analyzer-modal"
    :class="injectedIsShowDataAnalyzer?.get() ? '' : 'd-none'"
    class="w-xxs fade-transition"
  >
    <div
      class="rounded-top-3 bg-green-darker text-white border-0 fw-bold p-3 d-flex justify-content-between align-items-center"
    >
      <div>{{ $t("interactiveMap.O1") }}</div>
      <Icon
        name="material-symbols:close-rounded"
        class="fs-5 darken-hover"
        role="button"
        @click="injectedIsShowDataAnalyzer?.set(false)"
      />
    </div>
    <div
      v-if="currentStage >= 3"
      class="d-flex bg-green-darker"
      style="gap: 2px"
    >
      <button
        class="btn border-0 flex-1 fs-8 p-2 fw-bold rounded-0"
        :class="currentStage === 3 ? 'bg-white' : 'bg-neutral-200'"
        @click="injectedStage?.set(3)"
      >
        {{ $t("dataAnalyzer.currentCondition.O1") }}
      </button>
      <button
        :disabled="!isShowBenefit"
        class="btn border-0 flex-1 fs-8 p-2 fw-bold rounded-0"
        :class="currentStage > 3 ? 'bg-white' : 'bg-neutral-200'"
        @click="injectedStage?.set(4)"
      >
        {{ $t("dataAnalyzer.inputBenefit.O1") }}
      </button>
    </div>
    <div
      class="bg-white text-green-darker rounded-bottom-3 p-3 overflow-y-auto shadow-sm data-analyzer-max-height"
    >
      <MapDataAnalyzer1InitialPage
        v-if="currentStage === 1"
        :handle-draw-stage="handleDrawStage2"
        :handle-upload-stage="handleUploadStage2"
      />
      <MapDataAnalyzer2ConfirmPolygon
        v-if="currentStage === 2"
        :condition="step2Condition"
      />
      <div v-if="currentStage >= 3">
        <div :class="currentStage === 3 ? '' : 'd-none'">
          <MapDataAnalyzer3CurrentCondition />
        </div>
        <div :class="currentStage > 3 ? '' : 'd-none'">
          <MapDataAnalyzer4Benefit />
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.accordion-button:after {
  background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23ffffff'><path fill-rule='evenodd' d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/></svg>") !important;
}
.accordion-button:focus {
  box-shadow: none;
  border-color: rgba(0, 0, 0, 0.125);
}
.data-analyzer-max-height {
  max-height: 550px;

  @media screen and (max-height: 768px) {
    max-height: 400px;
  }

  @media screen and (max-height: 576px) {
    max-height: 40vh;
  }
}
</style>
