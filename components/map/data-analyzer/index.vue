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

import type { PeopleGeneralDto } from "~/components/map/data-analyzer/3-current-condition/people";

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
    class="animate"
    :class="
      injectedIsShowDataAnalyzer?.get() ? 'slide d-flex flex-row' : 'slide-exit'
    "
  >
    <div class="">
      <div
        class="bg-green-darker text-white fw-bold p-3 d-flex justify-content-between align-items-center border-start-1 border-white"
        style="height: 46px"
      >
        <div>{{ $t("interactiveMap.O1") }}</div>
      </div>
      <!-- <div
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
      </div> -->
      <!-- class="bg-white text-green-darker overflow-y-auto shadow-sm data-analyzer-max-height" -->
      <div class="bg-white text-green-darker shadow-sm">
        <MapDataAnalyzer1InitialPage
          v-if="currentStage === 1"
          style="width: 400px"
          :handle-draw-stage="handleDrawStage2"
          :handle-upload-stage="handleUploadStage2"
        />
        <MapDataAnalyzer2ConfirmPolygon
          v-if="currentStage === 2"
          style="width: 400px"
          :condition="step2Condition"
        />
        <div v-if="currentStage >= 3" style="width: 1040px">
          <div v-if="currentStage === 3">
            <MapDataAnalyzer3CurrentCondition />
          </div>
          <div v-if="currentStage >= 4 && currentStage <= 5">
            <MapDataAnalyzer4Benefit />
          </div>
          <div v-if="currentStage === 6">
            <MapGenerateTemplate />
          </div>
        </div>
      </div>
    </div>
    <div
      :class="injectedIsShowDataAnalyzer?.get() ? '' : 'd-none'"
      class="d-flex flex-column justify-content-start"
    >
      <button
        class="btn-neutral-600 rounded-end-3 border-0 px-0 shadow"
        style="height: 46px"
        type="button"
        @click="
          injectedIsShowDataAnalyzer?.set(!injectedIsShowDataAnalyzer?.get())
        "
      >
        <Icon name="mdi:chevron-left" class="fs-5" />
        <!-- :class="isExpand ? 'chevron' : 'rotate-chevron'" -->
      </button>
    </div>
    <!-- style="width: 400px" -->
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
