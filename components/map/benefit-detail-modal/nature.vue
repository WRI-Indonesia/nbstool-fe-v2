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
      const eligibilityArea =
        this.injectedBenefit?.get()?.site_information.land_features;
      return {
        avoidanceDeforestation: eligibilityArea?.eligible_avdef_ha ?? 0,
        ecosystemRestoration:
          eligibilityArea?.eligible_ecosystem_restoration_ha ?? 0,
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
  <section :class="isModal ? '' : ''">
    <!-- <div :class="isModal ? 'bg-nature text-white py-7' : 'd-none'">
      <NbsIconBenefitDetailTree style="height: 60px; width: 60px" />
      <h5 class="mt-2">{{ $t("dataAnalyzer.currentCondition.N1") }}</h5>
      <hr class="border-white w-4xs opacity-75 mb-0" />
    </div> -->
    <div :class="isModal ? '' : ''">
      <div class="row g-3 align-items-start mt-3">
        <div class="col-md-6 p-0 m-0 all-center">
          <div class="d-flex flex-row">
            <img
              src="@/assets/images/benefit-detail/habitat-img.png"
              class="rounded-4 shadow-sm"
              alt="habitat"
            />
          </div>
        </div>
        <div class="col-md-6 p-0 m-0 d-flex justify-content-center flex-column">
          <h6 class="fs-6-5 mb-2">
            {{ $t("dataAnalyzer.benefit.N1") }}
            <Popper placement="bottom-end">
              <Icon
                name="ph:info"
                style="margin-bottom: 2px; width: 30px; height: 30px"
                class="pointer"
              />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                >
                  <!-- UNREGISTERED COPY -->
                  <!-- {{ $t("dataAnalyzer.benefitDetail.SI3") }} -->
                </div>
              </template>
            </Popper>
          </h6>
          <div
            v-if="isAvoided"
            class="bg-neutral-100 rounded-3 py-2 px-3 shadow-sm mb-3"
          >
            <div class="fs-7 mb-2">
              {{ $t("dataAnalyzer.inputBenefit.IB5") }}:
            </div>
            <div class="d-flex gap-3 align-items-start">
              <div
                class="bg-green-primary p-2 px-3 rounded-4 all-center flex-column text-center"
                style="width: 170px"
              >
                <!-- style="height: 120px; width: 120px" -->
                <NbsIconDataAnalyzerEcosystemConserved
                  class="mb-2"
                  filled
                  style="width: 75px; height: 75px"
                />
                <div class="fs-5 fw-bold text-white">
                  {{ benefitData.avoidanceDeforestation }} ha
                </div>
              </div>
              <p class="text-neutral-700 fs-7 flex-1">
                {{
                  $t("dataAnalyzer.benefitDetail.N1", {
                    X1: benefitData.avoidanceDeforestation,
                  })
                }}
              </p>
            </div>
          </div>
          <div
            v-if="isRestoration"
            class="bg-neutral-100 rounded-3 py-2 px-3 shadow-sm"
          >
            <div class="fs-7 mb-2">
              {{ $t("dataAnalyzer.inputBenefit.IB6") }}:
            </div>
            <div class="d-flex gap-3 align-items-start">
              <div
                class="bg-green-primary rounded-4 p-2 px-3 all-center flex-column text-center"
                style="width: 170px"
              >
                <!-- style="height: 120px; width: 120px" -->
                <NbsIconDataAnalyzerDeforestationConserved
                  class="mb-2"
                  filled
                  style="width: 75px; height: 75px"
                />
                <div class="fs-5 fw-bold text-white">
                  {{ benefitData.ecosystemRestoration }} ha
                </div>
              </div>
              <p class="text-neutral-700 fs-7 flex-1">
                {{
                  $t("dataAnalyzer.benefitDetail.N2", {
                    X1: benefitData.ecosystemRestoration,
                  })
                }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.bg-nature {
  background-image: url("assets/images/benefit-detail/bg-nature.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
