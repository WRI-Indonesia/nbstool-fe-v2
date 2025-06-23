<script lang="ts">
import * as Highcharts from "highcharts";
import axios, { type AxiosResponse } from "axios";
import { initBurnedLandChart } from "./burned-land-chart";
// import { initClimateCarbonChart } from "./climate-carbon-chart";
import type {
  ClimateDto,
  ClimateResDto,
} from "~/components/map/data-analyzer/3-current-condition/climate";
import {
  climateProvider,
  type TClimateProvider,
} from "~/components/map/provider";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  setup() {
    const config = useRuntimeConfig();
    const injectedClimate = inject<TClimateProvider>(climateProvider);
    const auth = useAuthStore();

    return {
      apiUrl: config.public.apiUrl,
      injectedClimate,
      auth,
    };
  },
  data() {
    return {
      data: null as ClimateDto | null,
      burnedLandChart: null as Highcharts.Chart | null,
      climateCarbonChart: null as Highcharts.Chart | null,
    };
  },
  methods: {
    getData() {
      const data = {
        section_type: "climate",
        session_id: this.auth?.sessionId || "",
      };

      return axios
        .get(
          `${this.apiUrl}/geos/feature/current-condition?${new URLSearchParams(data).toString()}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          },
        )
        .then((res: AxiosResponse<ClimateResDto>) => {
          const burnedLandData = res.data.result.climate;
          this.injectedClimate?.set(burnedLandData);
          this.$data.data = burnedLandData;
          this.$data.burnedLandChart = initBurnedLandChart(
            burnedLandData.burned_area.graph_data,
            this.$t("dataAnalyzer.currentCondition.C10"),
            this.$t("dataAnalyzer.currentCondition.C8"),
          );
          // this.$data.climateCarbonChart = initClimateCarbonChart({
          //   aboveGroundBiomass: 20,
          //   belowGroundBiomass: 30,
          //   soilOrganicCarbon: 50,
          // });
        });
    },
  },
  computed: {
    annualPrecipitation() {
      return {
        mean: (this.$data.data?.precipitation.mean ?? 0).toLocaleString("en"),
        max: (this.$data.data?.precipitation.max ?? 0).toLocaleString("en"),
        min: (this.$data.data?.precipitation.min ?? 0).toLocaleString("en"),
      };
    },
    annualTemperature() {
      return {
        mean: (this.$data.data?.temperature.mean ?? 0).toLocaleString("en"),
        max: (this.$data.data?.temperature.max ?? 0).toLocaleString("en"),
        min: (this.$data.data?.temperature.min ?? 0).toLocaleString("en"),
      };
    },
    burnedArea(): string {
      const area = this.$data.data?.burned_area.burn_area ?? 0;
      return area.toLocaleString("en") + " Ha";
    },
  },
  beforeUnmount() {
    this.$data.burnedLandChart?.destroy();
    this.$data.climateCarbonChart?.destroy();
  },
});
</script>

<template>
  <section id="current-condition-climate">
    <ApiHandler :api-callback="getData">
      <div>
        <!-- SECTION 1 -->
        <div class="row mb-3 gx-3">
          <div class="col-6">
            <div class="p-3 bg-blue-primary rounded-3 text-white h-100">
              <div class="fs-10 fw-semibold lh-145 text-neutral-200">
                {{ $t("dataAnalyzer.currentCondition.C2") }}
              </div>
              <div class="fs-9 fw-semibold lh-145">
                {{ $t("dataAnalyzer.currentCondition.C3") }}:
                {{ annualPrecipitation.mean }} mm
              </div>
              <div class="d-flex justify-content-between gap-1">
                <div>
                  <NbsIconConditionDetailCloud
                    filled
                    style="height: 30px; width: 40px"
                    class="my-2"
                  />
                  <div class="fs-9 fw-semibold lh-145">
                    {{ $t("dataAnalyzer.currentCondition.C4") }}:
                  </div>
                  <div class="fs-9 fw-semibold lh-145">
                    {{ annualPrecipitation.min }} mm
                  </div>
                </div>
                <div>
                  <NbsIconConditionDetailClouds
                    filled
                    style="height: 30px; width: 60px"
                    class="my-2"
                  />
                  <div class="fs-9 fw-semibold lh-145">
                    {{ $t("dataAnalyzer.currentCondition.C5") }}:
                  </div>
                  <div class="fs-9 fw-semibold lh-145">
                    {{ annualPrecipitation.max }} mm
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-6">
            <div
              class="p-3 rounded-3 text-neutral-900 climate-temperature-section position-relative h-100"
            >
              <div class="fs-10 fw-semibold lh-145 text-neutral-700">
                {{ $t("dataAnalyzer.currentCondition.C6") }}
              </div>
              <div class="fs-9 fw-semibold lh-145">
                {{ $t("dataAnalyzer.currentCondition.C3") }}:
                {{ annualTemperature.mean }} mm
              </div>
              <div class="d-flex justify-content-between gap-1">
                <div>
                  <NbsIconConditionDetailTempBlue
                    filled
                    style="height: 30px; width: 30px"
                    class="my-2"
                  />
                  <div class="fs-9 fw-semibold lh-145">
                    {{ $t("dataAnalyzer.currentCondition.C4") }}:
                  </div>
                  <div class="fs-9 fw-semibold lh-145">
                    {{ annualTemperature.min }} mm
                  </div>
                </div>
                <div>
                  <NbsIconConditionDetailTempRed
                    filled
                    style="height: 30px; width: 30px"
                    class="my-2"
                  />
                  <div class="fs-9 fw-semibold lh-145">
                    {{ $t("dataAnalyzer.currentCondition.C5") }}:
                  </div>
                  <div class="fs-9 fw-semibold lh-145">
                    {{ annualTemperature.max }} mm
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- SECTION 2 -->
        <div class="p-3 climate-carbon-section rounded-3 mb-3">
          <div class="row gx-1">
            <div
              class="col-12 d-flex justify-content-between align-items-center flex-wrap"
            >
              <div class="fs-9 fw-bold text-neutral-700">
                {{ $t("dataAnalyzer.currentCondition.C7") }}
              </div>
              <div class="fs-6 fw-bold text-blue-primary lh-120">
                {{ data?.carbon_storage.carbon_storage?.split(" ")[0] ?? 0 }}
                MtCO<sub>2</sub>e
              </div>
            </div>
          </div>
        </div>

        <!-- SECTION 3 -->
        <div class="px-3 py-2 burned-land-section rounded-3 mb-3 text-white">
          <div class="row gx-3 mb-2">
            <div class="col-5 d-flex flex-column justify-content-center">
              <div class="fs-10 fw-semibold lh-145 text-neutral-200 mb-2">
                {{ $t("dataAnalyzer.currentCondition.C8") }}
              </div>
              <div class="fs-5 fw-semibold lh-120 mb-2">
                {{ burnedArea }}
              </div>
              <div class="fs-10 fw-medium lh-145">
                {{
                  $t("dataAnalyzer.currentCondition.C9", {
                    X1: injectedClimate?.get()?.burned_area.burn_frequency,
                  })
                }}
              </div>
            </div>
            <div class="col-7">
              <div id="burnedLandChart"></div>
            </div>
          </div>
        </div>
      </div>
    </ApiHandler>
  </section>
</template>

<style lang="scss" scoped>
.climate-temperature-section {
  background-image: url("assets/images/data-analyzer/bg-climate-temperature.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.climate-carbon-section {
  background-image: url("assets/images/data-analyzer/bg-clouds.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}
.burned-land-section {
  background-image: url("assets/images/data-analyzer/bg-burn-land.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}
</style>
./burned-land-chart
