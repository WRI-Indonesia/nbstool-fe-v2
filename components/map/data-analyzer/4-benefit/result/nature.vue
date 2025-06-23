<script lang="ts">
import {
  benefitProvider,
  interventionTypeProvider,
  TBenefitProvider,
  TInterventionTypeArr,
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
    eligibilityArea() {
      const eligibilityArea =
        this.injectedBenefit?.get()?.site_information.land_features;
      return {
        avoidanceDeforestation: eligibilityArea?.eligible_avdef_ha ?? 0,
        ecosystemRestoration:
          eligibilityArea?.eligible_ecosystem_restoration_ha ?? 0,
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
    <!--    <div class="p-2 rounded-3 bg-neutral-100 mb-3">-->
    <!--      <div class="fs-8 fw-bold text-center mb-3">-->
    <!--        Forest Landscape Integrity Index (FLII)-->
    <!--      </div>-->
    <!--      <div class="row gx-3">-->
    <!--        <div class="col-4">-->
    <!--          <div class="fs-9 mb-2">Business as Usual</div>-->
    <!--          <img-->
    <!--            src="@/assets/images/data-analyzer/as-usual-img.png"-->
    <!--            alt="as-usual"-->
    <!--            class="w-100 mb-1"-->
    <!--          />-->
    <!--          <div class="fs-9 fw-light">FLII Score = 7.3</div>-->
    <!--        </div>-->
    <!--        <div class="col-4">-->
    <!--          <div class="fs-9 mb-2">With Intervention</div>-->
    <!--          <img-->
    <!--            src="@/assets/images/data-analyzer/with-intervention-img.png"-->
    <!--            alt="with-intervention"-->
    <!--            class="w-100 mb-1"-->
    <!--          />-->
    <!--          <div class="fs-9 fw-light">FLII Score = 7.5</div>-->
    <!--        </div>-->
    <!--        <div class="col-4">-->
    <!--          <div class="bg-white border border-neutral-300 rounded-3 p-1 h-100">-->
    <!--            <div class="fs-8 mb-1">Δ = +0.02</div>-->
    <!--            <div class="fs-9 fw-light">-->
    <!--              It save a 2% index of Forest Landscape by doing an intervention in-->
    <!--              this area.-->
    <!--            </div>-->
    <!--          </div>-->
    <!--        </div>-->
    <!--      </div>-->
    <!--    </div>-->
    <div class="p-2 rounded-3 bg-neutral-100">
      <div class="fs-8 fw-bold mb-3">{{ $t("dataAnalyzer.benefit.N1") }}</div>
      <div class="row gx-2">
        <div v-if="isRestoration" :class="isAvoided ? 'col-6' : 'col-12'">
          <div class="bg-white border border-neutral-300 rounded-3 p-2 h-100">
            <div class="fs-9 mb-2">
              {{ $t("dataAnalyzer.benefit.N2") }}
            </div>
            <div class="bg-green-primary rounded-3 p-2 all-center flex-column">
              <NbsIconDataAnalyzerDeforestationConserved
                filled
                style="width: 100px; height: 100px"
              />
              <div class="fs-4 fw-bold text-white">
                {{ eligibilityArea.ecosystemRestoration }} ha
              </div>
            </div>
          </div>
        </div>
        <div v-if="isAvoided" :class="isRestoration ? 'col-6' : 'col-12'">
          <div class="bg-white border border-neutral-300 rounded-3 p-2 h-100">
            <div class="fs-9 mb-2">
              {{ $t("dataAnalyzer.benefit.N3") }}
            </div>
            <div class="bg-green-primary rounded-3 p-2 all-center flex-column">
              <NbsIconDataAnalyzerEcosystemConserved
                filled
                style="width: 100px; height: 100px"
              />
              <div class="fs-4 fw-bold text-white">
                {{ eligibilityArea.avoidanceDeforestation }} ha
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
