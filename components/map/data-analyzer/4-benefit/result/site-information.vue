<script lang="ts">
import Highcharts from "highcharts";
import { initLandFeaturesChart } from "~/components/map/data-analyzer/4-benefit/result/land-features-chart";
import { benefitProvider, TBenefitProvider } from "~/components/map/provider";
import { BenefitDto } from "~/components/map/data-analyzer/4-benefit";

export default defineNuxtComponent({
  setup() {
    const injectedBenefit = inject<TBenefitProvider>(benefitProvider);
    return { injectedBenefit };
  },
  data() {
    return {
      landFeaturesChart: null as Highcharts.Chart | null,
    };
  },
  unmounted() {
    this.$data.landFeaturesChart?.destroy();
  },
  computed: {
    eligibilityArea() {
      const eligibilityArea =
        this.injectedBenefit?.get()?.site_information.land_features;
      return {
        total: Number(eligibilityArea?.non_eligible_project_area_pct ?? 0),
        avoidanceDeforestation: Number(
          eligibilityArea?.eligible_avdef_pct ?? 0,
        ),
        ecosystemRestoration: Number(
          eligibilityArea?.eligible_ecosystem_restoration_pct ?? 0,
        ),
      };
    },
    computedInjected() {
      return this.injectedBenefit?.get();
    },
  },
  watch: {
    computedInjected(benefit: BenefitDto) {
      if (benefit && !this.$data.landFeaturesChart) {
        const eligibilityArea = benefit.site_information.land_features;
        this.$data.landFeaturesChart = initLandFeaturesChart({
          total: {
            desc: this.$t("dataAnalyzer.benefit.SI2"),
            value: Number(eligibilityArea?.non_eligible_project_area_pct ?? 0),
          },
          avoidanceDeforestation: {
            desc: this.$t("dataAnalyzer.benefit.SI3"),
            value: Number(eligibilityArea?.eligible_avdef_pct ?? 0),
          },
          ecosystemRestoration: {
            desc: this.$t("dataAnalyzer.benefit.SI4"),
            value: Number(
              eligibilityArea?.eligible_ecosystem_restoration_pct ?? 0,
            ),
          },
          areaSize: String(eligibilityArea?.total_aoi_area_ha) ?? "0",
          title: this.$t("dataAnalyzer.benefit.SI1"),
        });
      }
    },
  },
});
</script>

<template>
  <section class="bg-neutral-100 rounded-3 p-2 pb-1">
    <div class="row gx-1 mb-3">
      <div class="col-4 all-center">
        <div id="landFeaturesChart"></div>
      </div>
      <div class="col-8 d-flex flex-column justify-content-center gap-2">
        <div class="d-flex gap-2 align-items-center fs-9">
          <div
            style="
              height: 9px;
              width: 9px;
              background-color: rgba(159, 160, 163, 1);
              margin-bottom: 1px;
            "
            class="rounded-circle shadow-sm"
          ></div>
          <div class="flex-1">
            <b>{{ eligibilityArea.total }}%</b>&nbsp;
            {{ $t("dataAnalyzer.benefit.SI2") }}
          </div>
        </div>
        <div class="d-flex gap-2 align-items-center fs-9">
          <div
            style="height: 9px; width: 9px; margin-bottom: 1px"
            class="rounded-circle bg-green-darker shadow-sm"
          ></div>
          <div class="flex-1">
            <b>{{ eligibilityArea.avoidanceDeforestation }}%</b>&nbsp;
            {{ $t("dataAnalyzer.benefit.SI3") }}
          </div>
        </div>
        <div class="d-flex gap-2 align-items-center fs-9">
          <div
            style="height: 9px; width: 9px; margin-bottom: 1px"
            class="rounded-circle bg-green-primary shadow-sm"
          ></div>
          <div class="flex-1">
            <b>{{ eligibilityArea.ecosystemRestoration }}%</b>&nbsp;
            {{ $t("dataAnalyzer.benefit.SI4") }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
