<script lang="ts">
import {
  benefitProvider,
  interventionTypeProvider,
  TBenefitProvider,
  TInterventionTypeArr,
} from "~/components/map/provider";

export default defineNuxtComponent({
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
  },
  setup() {
    const injectedBenefit = inject<TBenefitProvider>(benefitProvider);

    const injectedInterventionTypeArr = inject<TInterventionTypeArr>(
      interventionTypeProvider,
    );
    const interventionType = inject("interventionType") as (
      | "Avoided Deforestation"
      | "Ecosystem Restoration"
    )[];

    return {
      injectedBenefit,
      injectedInterventionTypeArr,
      interventionType,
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
      if (this.isModal) {
        return this.injectedInterventionTypeArr
          ?.get()
          .includes("Avoided Deforestation");
      }
      return this.interventionType?.includes("Avoided Deforestation");
    },
    isRestoration() {
      if (this.isModal) {
        return this.injectedInterventionTypeArr
          ?.get()
          .includes("Ecosystem Restoration");
      }
      return this.interventionType?.includes("Ecosystem Restoration");
    },
  },
});
</script>

<template>
  <div :class="isModal ? 'bg-neutral-100' : ''">
    <div :class="isModal ? 'bg-climate text-black py-7' : 'd-none'">
      <NbsIconBenefitDetailSun style="height: 70px; width: 70px" />
      <h5 class="mt-2">{{ $t("dataAnalyzer.currentCondition.C1") }}</h5>
      <hr class="w-4xs opacity-75 mb-0" />
    </div>

    <div :class="isModal ? 'px-md-4 px-3 py-5' : ''">
      <!-- SECTION 1 -->
      <section v-if="isAvoided" class="bg-blue-lighter rounded-4 p-3 mb-4">
        <h6 class="mb-3">
          {{ $t("dataAnalyzer.benefit.C1") }}
          <Popper placement="bottom">
            <Icon name="ph:info" style="margin-bottom: 2px" class="pointer" />
            <template #content>
              <div
                class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-md"
              >
                {{ $t("dataAnalyzer.benefitDetail.C8") }}
              </div>
            </template>
          </Popper>
        </h6>
        <div class="rounded-3 bg-white p-3">
          <div class="row g-3">
            <div :class="false ? 'col-lg-7' : 'col-lg-12'">
              <h1 class="mb-2">{{ benefitData.totalAvoidedCo2 }} ton</h1>
              <p class="fs-8 mb-2 text-green-darker">
                {{
                  $t("dataAnalyzer.benefitDetail.C1", {
                    X1: benefitData.totalAvoidedCo2,
                    X2: benefitData.projectDuration,
                  })
                }}
              </p>
            </div>
            <!-- <div
              v-if="benefitData.peatDecomposition !== 'false'"
              class="col-lg-5"
            >
              <div class="rounded-3 border border-neutral-600 h-100 p-3 fs-7">
                {{
                  $t("dataAnalyzer.benefitDetail.C2", {
                    X1: benefitData.peatDecomposition,
                  })
                }}
              </div>
            </div> -->
          </div>
        </div>
      </section>

      <!-- SECTION 2 -->
      <section v-if="isRestoration" class="bg-blue-lighter rounded-4 p-3 mb-4">
        <h6 class="mb-3">
          {{ $t("dataAnalyzer.benefit.C5") }}
          <Popper placement="bottom">
            <Icon name="ph:info" style="margin-bottom: 2px" class="pointer" />
            <template #content>
              <div
                class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-md"
              >
                {{ $t("dataAnalyzer.benefitDetail.C9") }}
              </div>
            </template>
          </Popper>
        </h6>
        <div class="row g-0">
          <img
            src="@/assets/images/benefit-detail/carbon-acc-img.png"
            alt="carbon"
            class="col-lg-6 rounded-start-3"
          />
          <div class="col-lg-6">
            <div
              class="p-3 bg-white h-100 rounded-end-3 d-flex flex-column justify-content-center"
            >
              <h1 class="text-blue-primary mb-1">
                {{ benefitData.totalSequesteredCo2 }} ton
              </h1>
              <h4 class="mb-3">{{ $t("dataAnalyzer.benefitDetail.C3") }}</h4>
              <p class="fs-8 mb-2 text-green-darker">
                <!-- WIP -->
                {{
                  $t("dataAnalyzer.benefitDetail.C6", {
                    X1: benefitData.totalSequesteredCo2,
                    X2: benefitData.totalSequesteredCo2,
                    X3: benefitData.projectDuration,
                  })
                }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 3 -->
      <!-- <section
        v-if="benefitData.carbonSequesteredTotal !== 'false'"
        class="bg-blue-lighter rounded-3 p-3 mb-4"
      >
        <h6 class="mb-3">
          {{ $t("dataAnalyzer.benefitDetail.C5") }}
          <Popper placement="bottom">
            <Icon
              name="ph:info"
              style="margin-bottom: 2px"
              class="pointer"
            />
            <template #content>
              <div
                class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-md"
              >
                {{ $t("dataAnalyzer.benefitDetail.C10") }}
              </div>
            </template>
          </Popper>
        </h6>
        <div class="row g-0">
          <img
            src="@/assets/images/benefit-detail/potential-carbon-img.png"
            alt="carbon"
            class="col-lg-6 rounded-start-3"
          />
          <div class="col-lg-6">
            <div
              class="p-3 bg-white h-100 d-flex flex-column justify-content-center rounded-end-3"
            >
              <h1 class="text-blue-primary mb-1">
                {{ benefitData.carbonSequesteredTotal }} ton
              </h1>
              <h4 class="mb-3">{{ $t("dataAnalyzer.benefitDetail.C4") }}</h4>
              <p class="fs-8 mb-2 text-green-darker">
                {{
                  $t("dataAnalyzer.benefitDetail.C7", {
                    X1: benefitData.carbonSequestered,
                    X2: benefitData.carbonSequesteredTotal,
                    X3: benefitData.projectDuration,
                  })
                }}
              </p>
            </div>
          </div>
        </div>
      </section> -->
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bg-climate {
  background-image: url("assets/images/benefit-detail/bg-climate.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
