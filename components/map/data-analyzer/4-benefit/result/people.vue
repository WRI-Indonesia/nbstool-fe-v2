<script lang="ts">
import { benefitProvider, TBenefitProvider } from "~/components/map/provider";

export default defineNuxtComponent({
  setup() {
    const injectedBenefit = inject<TBenefitProvider>(benefitProvider);
    return {
      injectedBenefit,
    };
  },
  computed: {
    ecosystemServices() {
      const annualWaterYield =
        this.injectedBenefit?.get()?.people.ecosystem_services;
      return {
        water: annualWaterYield?.improve_water_yield ?? 0,
        erosion: annualWaterYield?.reduce_erosion ?? 0,
      };
    },
  },
});
</script>

<template>
  <section>
    <div
      class="p-3 text-center bg-ecosystem-services rounded-3 text-orange-darker mb-3"
    >
      <div class="fs-8 fw-bold mb-3">{{ $t("dataAnalyzer.benefit.P1") }}</div>
      <div class="d-flex">
        <div class="flex-1 all-center fs-9 flex-column">
          <div class="fw-bold">{{ $t("dataAnalyzer.benefit.P2") }}</div>
          <h2 class="text-orange-primary">{{ ecosystemServices.erosion }}%</h2>
          <div class="fw-bold">{{ $t("dataAnalyzer.benefit.P3") }}</div>
        </div>
        <div style="width: 1px; height: 100px" class="bg-orange-primary"></div>
        <div class="flex-1 all-center flex-column fs-9">
          <div class="fw-bold">{{ $t("dataAnalyzer.benefit.P4") }}</div>
          <h2 class="text-orange-primary">{{ ecosystemServices.water }}%</h2>
          <div class="fw-bold">{{ $t("dataAnalyzer.benefit.P5") }}</div>
        </div>
      </div>
    </div>
    <div class="px-5 py-3 rounded-3 bg-tertiary-100">
      <div class="fs-8 fw-bold mb-3 text-center">
        {{ $t("dataAnalyzer.benefit.P6") }}
      </div>
      <div class="row g-2">
        <div class="col-6">
          <div class="bg-orange-primary px-3 py-2 h-100 rounded-3">
            <div
              class="fs-9 text-orange-lighter text-center mb-2 all-center"
              style="height: 32px"
            >
              {{ $t("dataAnalyzer.benefit.P7") }}
            </div>
            <NbsIconDataAnalyzerSurfaceTemperature
              filled
              style="width: 50px; height: 50px"
              class="mx-auto d-block"
            />
          </div>
        </div>
        <div class="col-6">
          <div class="bg-orange-primary px-3 py-2 h-100 rounded-3">
            <div class="fs-9 text-orange-lighter text-center mb-2">
              {{ $t("dataAnalyzer.benefit.P8") }}
            </div>
            <NbsIconDataAnalyzerFloodRisk
              filled
              style="width: 50px; height: 50px"
              class="mx-auto d-block"
            />
          </div>
        </div>
        <div class="col-6">
          <div class="bg-orange-primary px-1 py-2 h-100 rounded-3">
            <div class="fs-9 text-orange-lighter text-center mb-2">
              {{ $t("dataAnalyzer.benefit.P9") }}
            </div>
            <NbsIconDataAnalyzerRecOpp
              filled
              style="width: 50px; height: 50px"
              class="mx-auto d-block"
            />
          </div>
        </div>
        <div class="col-6">
          <div class="bg-orange-primary px-3 py-2 h-100 rounded-3">
            <div class="fs-9 text-orange-lighter text-center mb-2">
              {{ $t("dataAnalyzer.benefit.P10") }}
            </div>
            <NbsIconDataAnalyzerJobOpp
              filled
              style="width: 50px; height: 50px"
              class="mx-auto d-block"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.bg-ecosystem-services {
  border: 1.18px solid #f9cc9c;
  background: linear-gradient(
      219deg,
      rgba(255, 228, 197, 0.89) -16.67%,
      rgba(255, 255, 255, 0) 79.24%
    ),
    rgba(255, 255, 255, 0.71);
}
</style>
