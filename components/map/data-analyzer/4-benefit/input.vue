<script lang="ts">
import axios from "axios";
import { PropType } from "vue";
import {
  reselectLocationProvider,
  type TReselectLocationProvider,
  interventionTypeProvider,
  stageProvider,
  type TStageProvider,
  type TInterventionTypeArr,
  // historyProvider,
  // type THistoryProvider,
} from "~/components/map/provider";
import { useAuthStore } from "~/store/auth";

type InterventionType = "Avoided Deforestation" | "Ecosystem Restoration";

export default defineNuxtComponent({
  props: {
    showBenefit: {
      type: Function as PropType<() => void>,
      required: true,
    },
  },
  setup() {
    const reselectLocation = inject<TReselectLocationProvider>(
      reselectLocationProvider,
    );
    const config = useRuntimeConfig();
    const auth = useAuthStore();

    const injectedInterventionTypeArr = inject<TInterventionTypeArr>(
      interventionTypeProvider,
    );

    const injectedStage = inject<TStageProvider>(stageProvider);

    // const injectedHistory = inject<THistoryProvider>(historyProvider);

    const {
      data: queryData,
      isFetching,
      // error,
      // refetch,
    } = useInterventionType(config.public.apiUrl, {
      session_id: auth.sessionId || "",
    });

    return {
      reselectLocation,
      apiUrl: config.public.apiUrl,
      auth,
      queryData,
      isFetching,
      injectedInterventionTypeArr,
      injectedStage,
      // injectedHistory,
    };
  },
  data() {
    return {
      isLoading: false,
      errMessage: null as string | null,
      interventionType: [] as (
        | "Avoided Deforestation"
        | "Ecosystem Restoration"
      )[],
      projectDuration: 20,
      estimatedUnplannedDeforestation: 0,
      landCoverType: [] as string[],
    };
  },
  methods: {
    handleInterventionType(type: InterventionType): void {
      const { interventionType } = this.$data;
      if (!interventionType.includes(type))
        this.interventionType = [...interventionType, type];
      else this.interventionType = interventionType.filter((x) => x !== type);
    },
    handleClassInterventionType(type: InterventionType): string {
      if (this.$data.interventionType.includes(type)) {
        return "btn-green-lighter border-1 border border-black";
      }
      return "btn-neutral-100 border-1 border-transparent";
    },
    handleLandCoverType(type: string): void {
      const { landCoverType } = this.$data;
      if (!landCoverType.includes(type))
        this.$data.landCoverType = [...landCoverType, type];
      else this.$data.landCoverType = landCoverType.filter((x) => x !== type);
    },
    handleClassLandCoverType(type: string): string {
      if (this.$data.landCoverType.includes(type)) {
        return "btn-green-lighter border-1 border border-black px-2";
      }
      return "btn-neutral-100 border-0";
    },
    handleCalculate() {
      const {
        projectDuration,
        estimatedUnplannedDeforestation,
        interventionType,
        landCoverType,
      } = this.$data;
      this.$data.errMessage = null;

      const data = {
        session_id: this.auth.sessionId,
        project_duration: projectDuration,
        intervention: interventionType,
        estimated_unplanned_deforestation: interventionType.includes(
          "Avoided Deforestation",
        )
          ? estimatedUnplannedDeforestation
          : 0,
        rest_target: interventionType.includes("Ecosystem Restoration")
          ? landCoverType
          : [],
      };
      this.isLoading = true;
      axios
        .post(`${this.apiUrl}/geos/map/explorer`, data)
        .then(() => {
          this.injectedInterventionTypeArr?.set(interventionType);
          this.showBenefit();
        })
        .catch((e) => (this.errMessage = e.message ?? "Internal Server Error"))
        .finally(() => (this.isLoading = false));
    },
  },
  computed: {
    isDisableCalculate() {
      return this.interventionType.length === 0;
    },
  },
});
</script>

<template>
  <div class="pb-3">
    <div
      v-if="isLoading || isFetching"
      class="all-center flex-column gap-3 pt-3"
    >
      <div
        class="spinner-border m-2 text-green-secondary"
        style="height: 3.5rem; width: 3.5rem"
        role="status"
      >
        <span class="visually-hidden">Loading...</span>
      </div>
      <h6 class="fs-7">{{ $t("dataAnalyzer.analyzing.A1") }}</h6>
    </div>
    <div
      v-else
      class="px-3 overflow-y-scroll pb-3"
      style="max-height: calc(100vh - 46px - 72px)"
    >
      <div class="pt-4 pb-4">
        <Breadcrumb
          :back-callback="
            () => {
              const curStage = injectedStage?.get();

              if (curStage && curStage > 0) injectedStage?.set(curStage - 1);
            }
          "
        />
      </div>
      <section
        class="bg-danger bg-opacity-10 border-opacity-25 border-danger px-3 py-2 rounded-3 border-dashed mb-4"
      >
        <div
          class="d-flex justify-content-between gap-3 align-items-center mb-1"
        >
          <div class="fs-8 fw-bold">
            {{ $t("dataAnalyzer.inputBenefit.IB1") }}
          </div>
          <NbsIconDataAnalyzerSetting style="width: 20px; height: 20px" />
        </div>
        <div class="fs-9 text-neutral-600">
          {{ $t("dataAnalyzer.inputBenefit.IB2") }}
        </div>
      </section>
      <section class="text-center pb-3">
        <div class="fs-8 fw-bold mb-1">
          {{ $t("dataAnalyzer.inputBenefit.IB3") }}
        </div>
        <div class="fs-9 mb-3">
          {{ $t("dataAnalyzer.inputBenefit.IB4") }}
        </div>
        <div class="row gx-3">
          <div
            class="col-6"
            :class="`${!queryData?.result.includes('Avoided deforestation') ? 'cursor-not-allowed' : ''}`"
          >
            <button
              class="btn darken-hover-light fs-8 fw-bold p-3 rounded-3 position-relative h-100 mt-3"
              :class="`${handleClassInterventionType('Avoided Deforestation')} ${!queryData?.result.includes('Avoided deforestation') ? 'cursor-not-allowed' : ''}`"
              :disabled="!queryData?.result.includes('Avoided deforestation')"
              @click="handleInterventionType('Avoided Deforestation')"
            >
              <NbsIconDataAnalyzerCircleCheck
                v-if="interventionType.includes('Avoided Deforestation')"
                class="position-absolute"
                style="width: 30px; height: 30px; left: 10px; top: 10px"
                filled
              />
              <NbsIconMapAvoidDeforestation
                style="width: 60px; height: 60px; margin-bottom: 5px"
                filled
                class="d-block mx-auto"
              />
              <span class="d-block mx-auto">{{
                $t("dataAnalyzer.inputBenefit.IB5")
              }}</span>
              <span class="fw-regular fs-10 d-block mx-auto">
                {{ $t("dataAnalyzer.inputBenefit.IB13") }}
              </span>
            </button>
          </div>
          <div
            class="col-6"
            :class="`${!queryData?.result.includes('Ecosystem restoration') ? 'cursor-not-allowed' : ''}`"
          >
            <button
              class="btn darken-hover-light fs-8 fw-bold p-3 rounded-3 position-relative h-100 mt-3"
              :class="`${handleClassInterventionType('Ecosystem Restoration')} ${!queryData?.result.includes('Ecosystem restoration') ? 'cursor-not-allowed' : ''}`"
              :disabled="!queryData?.result.includes('Ecosystem restoration')"
              @click="handleInterventionType('Ecosystem Restoration')"
            >
              <NbsIconDataAnalyzerCircleCheck
                v-if="interventionType.includes('Ecosystem Restoration')"
                class="position-absolute"
                style="width: 30px; height: 30px; left: 10px; top: 10px"
                filled
              />
              <NbsIconMapEcosystemRestoration
                style="width: 60px; height: 60px; margin-bottom: 5px"
                filled
                class="d-block mx-auto"
              />
              <span class="d-block mx-auto">{{
                $t("dataAnalyzer.inputBenefit.IB6")
              }}</span>
              <span class="fw-regular fs-10 d-block mx-auto">
                {{ $t("dataAnalyzer.inputBenefit.IB14") }}
              </span>
            </button>
          </div>
        </div>
      </section>
      <hr />
      <section class="text-center">
        <div class="fs-8 fw-bold mb-1">
          {{ $t("dataAnalyzer.inputBenefit.IB7") }}
        </div>
        <div class="fs-9 mb-3">
          {{ $t("dataAnalyzer.inputBenefit.IB8") }}
        </div>
        <SliderRange
          id="projectDurationSlider"
          :labels="[20, '', 30, '', 40, '', 50, '', 60, '', 70]"
          :step="5"
          :min="20"
          :max="70"
          :value="projectDuration"
          :on-change="(value: number) => (projectDuration = value)"
          :width="80"
          label-class="fs-9"
        />
        <hr />
      </section>
      <!-- <section
        v-if="interventionType.includes('Avoided Deforestation')"
        class="text-center"
      >
        <div class="fs-8 fw-bold mb-3">
          {{ $t("dataAnalyzer.inputBenefit.IB9") }}
        </div>
        <SliderRange
          id="estimatedUnplannedDeforestationSlider"
          :labels="['0%', '', '20%', '', '40%', '', '60%', '', '80%', '', '100%']"
          :step="10"
          :min="0"
          :max="100"
          :value="estimatedUnplannedDeforestation"
          :on-change="
            (value: number) => (estimatedUnplannedDeforestation = value)
          "
          :width="80"
          label-class="fs-9"
        />
        <div class="fs-10 mt-3">
          {{ $t("dataAnalyzer.inputBenefit.IB10") }}
        </div>
        <hr />
      </section>
      <section
        v-if="interventionType.includes('Ecosystem Restoration')"
        class="text-center"
      >
        <div class="fs-8 fw-bold mb-3">
          {{ $t("dataAnalyzer.inputBenefit.IB11") }}
        </div>
        <div class="d-flex justify-content-center gap-2 mb-2">
          <button
            class="rounded-3 fs-10 fw-bold btn d-flex flex-column justify-content-between darken-hover-light position-relative"
            :class="handleClassLandCoverType('Cropland')"
            style="width: 100px"
            @click="handleLandCoverType('Cropland')"
          >
            <NbsIconDataAnalyzerCircleCheck
              v-if="landCoverType.includes('Cropland')"
              class="position-absolute"
              style="width: 15px; height: 15px"
              filled
            />
            <span class="d-block w-100">
              <span class="justify-content-end d-flex">
                <NbsIconMapInfo style="width: 15px; height: 15px" />
              </span>
            </span>
            <NbsIconConditionDetailCropland
              class="d-block mx-auto"
              style="
                width: 55px;
                height: 55px;
                margin-bottom: -5px;
                margin-top: -10px;
              "
            />
            <span class="d-block mx-auto">
              {{ $t("dataAnalyzer.currentCondition.SI10") }}
            </span>
          </button>
          <button
            class="rounded-3 fs-10 fw-bold btn d-flex flex-column justify-content-between darken-hover-light position-relative"
            style="width: 100px"
            :class="handleClassLandCoverType('Other land with tree cover')"
            @click="handleLandCoverType('Other land with tree cover')"
          >
            <NbsIconDataAnalyzerCircleCheck
              v-if="landCoverType.includes('Other land with tree cover')"
              class="position-absolute"
              style="width: 15px; height: 15px"
              filled
            />
            <span class="d-block w-100">
              <span class="justify-content-end d-flex">
                <NbsIconMapInfo style="width: 15px; height: 15px" />
              </span>
            </span>
            <NbsIconConditionDetailTreeCover
              class="d-block mb-1 mx-auto"
              style="width: 35px; height: 35px"
            />
            <span class="d-block mx-auto">
              {{ $t("dataAnalyzer.currentCondition.SI12") }}
            </span>
          </button>
          <button
            class="rounded-3 fs-10 fw-bold btn d-flex flex-column justify-content-between darken-hover-light position-relative"
            style="width: 100px"
            :class="handleClassLandCoverType('Plantation')"
            @click="handleLandCoverType('Plantation')"
          >
            <NbsIconDataAnalyzerCircleCheck
              v-if="landCoverType.includes('Plantation')"
              class="position-absolute"
              style="width: 15px; height: 15px"
              filled
            />
            <span class="d-block w-100">
              <span class="justify-content-end d-flex">
                <NbsIconMapInfo style="width: 15px; height: 15px" />
              </span>
            </span>
            <NbsIconConditionDetailPlantation
              class="d-block mb-1 mx-auto"
              style="width: 40px; height: 40px"
            />
            <span class="d-block mx-auto">
              {{ $t("dataAnalyzer.currentCondition.SI13") }}
            </span>
          </button>
        </div>
        <div class="d-flex justify-content-center gap-2">
          <button
            class="rounded-3 fs-10 fw-bold btn d-flex flex-column justify-content-between darken-hover-light position-relative"
            :class="handleClassLandCoverType('Short vegetation')"
            style="width: 100px"
            @click="handleLandCoverType('Short vegetation')"
          >
            <NbsIconDataAnalyzerCircleCheck
              v-if="landCoverType.includes('Short vegetation')"
              class="position-absolute"
              style="width: 15px; height: 15px"
              filled
            />
            <span class="d-block w-100">
              <span class="justify-content-end d-flex">
                <NbsIconMapInfo style="width: 15px; height: 15px" />
              </span>
            </span>
            <NbsIconConditionDetailShortVegetation
              class="d-block mb-1 mx-auto"
              style="width: 45px; height: 45px"
            />
            <span class="d-block mx-auto">
              {{ $t("dataAnalyzer.currentCondition.SI14") }}
            </span>
          </button>
          <button
            class="rounded-3 fs-10 fw-bold btn d-flex flex-column justify-content-between darken-hover-light position-relative"
            :class="handleClassLandCoverType('Sparse vegetation')"
            style="width: 100px"
            @click="handleLandCoverType('Sparse vegetation')"
          >
            <NbsIconDataAnalyzerCircleCheck
              v-if="landCoverType.includes('Sparse vegetation')"
              class="position-absolute"
              style="width: 15px; height: 15px"
              filled
            />
            <span class="d-block w-100">
              <span class="justify-content-end d-flex">
                <NbsIconMapInfo style="width: 15px; height: 15px" />
              </span>
            </span>
            <NbsIconConditionDetailSparseVegetation
              class="d-block mx-auto"
              style="width: 45px; height: 45px"
            />
            <span class="d-block mx-auto">
              {{ $t("dataAnalyzer.currentCondition.SI15") }}
            </span>
          </button>
        </div>
      </section> -->
      <!-- <button
        class="btn btn-sm btn-outline-green-primary w-100 rounded-pill mb-2 mt-3"
        @click="
          () => {
            if (reselectLocation) {
              reselectLocation();
            }
            injectedHistory?.set(1);
          }
        "
      >
        {{ $t("dataAnalyzer.drawPolygon.DP7") }}
        <NbsIconMapRefresh style="width: 18px; height: 18px" />
      </button> -->
      <div
        v-if="errMessage"
        class="fs-9 px-3 mb-2 text-danger d-flex align-items-center gap-2"
      >
        <Icon
          name="material-symbols-light:warning-outline"
          class="fs-5"
          style="margin-bottom: 1px"
        />
        <div>{{ errMessage }}</div>
      </div>
      <button
        class="btn btn-green-primary rounded-pill btn-sm w-100"
        :disabled="isDisableCalculate"
        @click="handleCalculate"
      >
        {{ $t("dataAnalyzer.inputBenefit.IB12") }}
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.cursor-not-allowed {
  cursor: not-allowed !important;
}
</style>
