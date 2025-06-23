<script lang="ts">
import {
  benefitProvider,
  interventionTypeProvider,
  TInterventionTypeArr,
  type TBenefitProvider,
} from "~/components/map/provider";

export default defineNuxtComponent({
  setup() {
    const injectedBenefit = inject<TBenefitProvider>(benefitProvider);

    const injectedInterventionTypeArr = inject<TInterventionTypeArr>(
      interventionTypeProvider,
    );

    return {
      injectedBenefit,
      injectedInterventionTypeArr,
    };
  },
  computed: {
    benefitData() {
      const benefit = this.injectedBenefit?.get();
      return {
        projectDuration: (
          benefit?.climate.potential_avoided.project_duration ??
          benefit?.climate.potential_sequestered.proj_duration ??
          0
        ).toLocaleString("en"),
        totalSequesteredCo2: (
          benefit?.climate.potential_sequestered.total_co2eq ?? 0
        ).toLocaleString("en"),
        totalAvoidedCo2: (
          benefit?.climate.potential_avoided.total_co2eq ?? 0
        ).toLocaleString("en"),
      };
    },
    isAvoided() {
      return this.injectedInterventionTypeArr
        ?.get()
        .includes("Avoided Deforestation");
    },
    isRestoration() {
      return this.injectedInterventionTypeArr
        ?.get()
        .includes("Ecosystem Restoration");
    },
  },
});
</script>

<template>
  <section>
    <div class="rounded-3 p-3 bg-neutral-200 mb-3">
      <div v-if="isAvoided">
        <!-- :class="benefitData?.peatDecomposition !== 'false' ? 'mb-3' : ''" -->
        <div class="fs-8 fw-bold text-center mb-1">
          {{ $t("dataAnalyzer.benefit.C1") }}
        </div>
        <div class="position-relative bg-white p-2 text-center rounded-3 mb-3">
          <NbsIconDataAnalyzerCarbon
            class="position-absolute"
            style="width: 50px; height: 50px; top: 5px; right: 5px"
          />
          <div class="fs-3">{{ benefitData.totalAvoidedCo2 }} ton</div>
          <div class="fs-6 fw-bold">{{ $t("dataAnalyzer.benefit.C2") }}</div>
          <hr class="border-blue-secondary opacity-100 my-2" />
          <div class="fs-9 fw-light">
            {{
              $t("dataAnalyzer.benefit.C3", { X1: benefitData.projectDuration })
            }}
          </div>
        </div>
      </div>
      <div v-if="isRestoration">
        <!-- :class="benefitData?.peatDecomposition !== 'false' ? 'mb-3' : ''" -->
        <div class="fs-8 fw-bold text-center mb-1">
          {{ $t("dataAnalyzer.benefit.C5") }}
        </div>
        <div class="position-relative bg-white p-2 text-center rounded-3 mb-3">
          <NbsIconDataAnalyzerCarbon
            class="position-absolute"
            style="width: 50px; height: 50px; top: 5px; right: 5px"
          />
          <div class="fs-3">{{ benefitData.totalSequesteredCo2 }} ton</div>
          <div class="fs-6 fw-bold">{{ $t("dataAnalyzer.benefit.C2") }}</div>
          <hr class="border-blue-secondary opacity-100 my-2" />
          <div class="fs-9 fw-light">
            {{
              $t("dataAnalyzer.benefit.C3", {
                X1: benefitData.projectDuration,
              })
            }}
          </div>
        </div>
      </div>
      <!-- <div
        v-if="benefitData?.peatDecomposition !== 'false'"
        class="bg-white p-2 rounded-3"
      >
        <div class="row gx-3">
          <div class="col-5">
            <div class="h-100 all-center">
              <NbsIconDataAnalyzerDecomposition
                filled
                style="width: 120px; height: 120px"
              />
            </div>
          </div>
          <div class="col-7">
            <div class="h-100 d-flex flex-column justify-content-center">
              <div class="fs-3">{{ benefitData.peatDecomposition }} ton</div>
              <div class="fs-9 fw-light">
                {{ $t("dataAnalyzer.benefit.C4") }}
              </div>
            </div>
          </div>
        </div>
      </div> -->
    </div>

    <!-- <div class="rounded-3 p-3 bg-neutral-200">
      <div class="row fs-9 mb-1">
        <div
          v-if="isAvoided"
          :class="isRestoration ? 'col-6' : 'col-12 text-center'"
        >
          <p>{{ $t("dataAnalyzer.benefit.C1") }}</p>
        </div>
        <div v-if="isRestoration" :class="isAvoided ? 'col-6' : 'col-12'">
          <p>{{ $t("dataAnalyzer.benefit.C5") }}</p>
        </div>
      </div>
      <div class="row fs-4 mb-2">
        <div
          v-if="isAvoided"
          :class="isRestoration ? 'col-6' : 'col-12 text-center'"
        >
          <div class="bg-white rounded-3 p-2 text-center h-100 all-center">
            {{ benefitData.totalAvoidedCo2 }} ton
          </div>
        </div>
        <div v-if="isRestoration" :class="isAvoided ? 'col-6' : 'col-12'">
          <div class="bg-white rounded-3 p-2 text-center h-100 all-center">
            {{ benefitData.totalSequesteredCo2 }} ton
          </div>
        </div>
      </div>
      <div class="fs-9 fw-light text-center">
        {{ $t("dataAnalyzer.benefit.C3", { X1: benefitData.projectDuration }) }}
      </div>
    </div> -->
  </section>
</template>
