<script lang="ts">
import { type EChartsType } from "echarts/core";

import {
  initBurnedLand,
  initPrecipitation,
  initTemperature,
} from "./chartRenderer";
import {
  BURNED_AREA_CHART_OPTION,
  PRECIPITATION_CHART_OPTION,
  TEMPERATURE_CHART_OPTION,
} from "./chartConstant";
import { initCarbonStorageChart } from "./carbon-storage-chart";

import {
  climateProvider,
  type TClimateProvider,
} from "~/components/map/provider";
import type { ClimateDto } from "~/components/map/data-analyzer/3-current-condition/climate";

export default defineNuxtComponent({
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
  },
  setup() {
    const injectedClimate = inject<TClimateProvider>(climateProvider);
    return {
      injectedClimate,
    };
  },
  data() {
    return {
      temperatureChart: null as EChartsType | null,
      precipitationChart: null as EChartsType | null,
      carbonStorageChart: null as Highcharts.Chart | null,
      burnedLandChart: null as EChartsType | null,
    };
  },
  mounted() {
    if (
      process.browser &&
      this.climateInject &&
      !this.$data.temperatureChart &&
      !this.$data.precipitationChart &&
      !this.$data.carbonStorageChart &&
      !this.$data.burnedLandChart
    ) {
      this.$data.temperatureChart = initTemperature(
        document.getElementById("temperature-chart"),
        TEMPERATURE_CHART_OPTION(
          this.climateInject.temperature.graph_data,
          this.$t("dataAnalyzer.currentConditionDetail.C1"),
        ),
      );

      this.$data.precipitationChart = initPrecipitation(
        document.getElementById("precipitation-chart"),
        PRECIPITATION_CHART_OPTION(
          this.climateInject.precipitation.graph_data,
          this.$t("dataAnalyzer.currentConditionDetail.C2"),
        ),
      );

      this.$data.carbonStorageChart = initCarbonStorageChart({
        aboveGroundBiomass: Number(
          this.climateInject.carbon_storage.aboveground_percent ?? 0,
        ),
        belowGroundBiomass: Number(
          this.climateInject.carbon_storage.belowground_percent ?? 0,
        ),
        soilOrganicCarbon: Number(
          this.climateInject.carbon_storage.soil_percent ?? 0,
        ),
        totalCarbonStorage: String(
          this.climateInject.carbon_storage.carbon_storage ?? "0",
        ),
        // aboveGroundBiomass: 20,
        // belowGroundBiomass: 30,
        // soilOrganicCarbon: 50,
      });

      this.$data.burnedLandChart = initBurnedLand(
        document.getElementById("burned-area-chart"),
        BURNED_AREA_CHART_OPTION(
          this.climateInject.burned_area.graph_data,
          this.$t("dataAnalyzer.currentCondition.C8"),
        ),
      );
    }
  },
  beforeUnmount() {
    this.$data?.temperatureChart?.dispose();
    this.$data?.precipitationChart?.dispose();
    this.$data?.burnedLandChart?.dispose();
    this.$data?.carbonStorageChart?.destroy();
  },
  computed: {
    climateInject(): ClimateDto | undefined {
      return this.injectedClimate?.get() ?? undefined;
    },
    carbonStorage() {
      const carbonStorage = this.injectedClimate?.get()?.carbon_storage;
      return {
        soilNumber: carbonStorage?.soil_number ?? 0,
        carbonStoragePlain: carbonStorage?.carbon_storage_plain ?? 0,
        soilPercent: carbonStorage?.soil_percent ?? 0,
      };
    },
  },
  watch: {
    climateInject(val: ClimateDto | undefined) {
      if (
        process.browser &&
        val &&
        !this.$data.temperatureChart &&
        !this.$data.precipitationChart &&
        !this.$data.carbonStorageChart &&
        !this.$data.burnedLandChart
      ) {
        this.$data.temperatureChart = initTemperature(
          document.getElementById("temperature-chart"),
          TEMPERATURE_CHART_OPTION(
            val.temperature.graph_data,
            this.$t("dataAnalyzer.currentConditionDetail.C1"),
          ),
        );

        this.$data.precipitationChart = initPrecipitation(
          document.getElementById("precipitation-chart"),
          PRECIPITATION_CHART_OPTION(
            val.precipitation.graph_data,
            this.$t("dataAnalyzer.currentConditionDetail.C2"),
          ),
        );

        this.$data.carbonStorageChart = initCarbonStorageChart({
          aboveGroundBiomass: Number(
            val.carbon_storage.aboveground_percent ?? 0,
          ),
          belowGroundBiomass: Number(
            val.carbon_storage.belowground_percent ?? 0,
          ),
          soilOrganicCarbon: Number(val.carbon_storage.soil_percent ?? 0),
          totalCarbonStorage: String(val.carbon_storage.carbon_storage ?? "0"),
          // aboveGroundBiomass: 20,
          // belowGroundBiomass: 30,
          // soilOrganicCarbon: 50,
        });

        this.$data.burnedLandChart = initBurnedLand(
          document.getElementById("burned-area-chart"),
          BURNED_AREA_CHART_OPTION(
            val.burned_area.graph_data,
            this.$t("dataAnalyzer.currentCondition.C8"),
          ),
        );
      }
    },
  },
});
</script>

<template>
  <div id="currentConditionDetailClimate" :class="isModal ? 'pt-5' : ''">
    <!-- SECTION 1 -->
    <!-- <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div :class="isModal ? 'mb-5' : 'd-none'">
        <h5 class="fw-bold text-neutral-900 text-center">
          {{ $t("dataAnalyzer.currentCondition.C1") }}
        </h5>
        <hr class="border-2 mx-auto max-w-4xs w-100 opacity-100" />
      </div>
      <img
        src="@/assets/images/condition-detail/clouds-img.png"
        alt="cloud-image"
        class="w-100 rounded-3 shadow-sm"
      />
    </section> -->

    <!-- SECTION 2 -->
    <section :class="isModal ? 'px-4' : ''">
      <div
        class="row g-4 border border-2 border-neutral-300 rounded-3 p-4 mb-4"
      >
        <div class="col-md-5 pt-0 px-0 mt-0">
          <div class="">
            <h6 class="mb-2 fs-6-5">
              {{ $t("dataAnalyzer.currentCondition.C7") }}
              <Popper placement="bottom-end">
                <Icon
                  name="ph:info"
                  style="margin-bottom: 2px; height: 30px; width: 30px"
                  class="pointer"
                />
                <template #content>
                  <div
                    class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                  >
                    {{ $t("information.C3") }}
                  </div>
                </template>
              </Popper>
            </h6>
            <div id="initCarbonStorageChartDetail"></div>
          </div>
        </div>
        <div class="col-md-7 pt-0 px-0 mt-0">
          <div class="all-center flex-column">
            <div>
              <img
                src="@/assets/images/condition-detail/carbon-storage-total.png"
                alt="carbon storage total"
                class="w-100 h-auto"
              />
            </div>
            <!-- <div>
              <div class="d-flex gap-2 align-items-center fs-9">
                <div
                  style="height: 10px; width: 10px; margin-bottom: 1px"
                  class="rounded-circle shadow-sm bg-blue-darker"
                ></div>
                <div class="flex-1">
                  {{ $t("dataAnalyzer.currentConditionDetail.C7") }}
                </div>
              </div>
              <div class="d-flex gap-2 align-items-center fs-9">
                <div
                  style="height: 10px; width: 10px; margin-bottom: 1px"
                  class="rounded-circle bg-blue-primary shadow-sm"
                ></div>
                <div class="flex-1">
                  {{ $t("dataAnalyzer.currentConditionDetail.C8") }}
                </div>
              </div>
              <div class="d-flex gap-2 align-items-center fs-9">
                <div
                  style="height: 10px; width: 10px; margin-bottom: 1px"
                  class="rounded-circle bg-blue-lighter shadow-sm"
                ></div>
                <div class="flex-1">
                  {{ $t("dataAnalyzer.currentConditionDetail.C9") }}
                </div>
              </div>
            </div> -->
          </div>
        </div>
        <div class="col-md-12 px-0 pt-0 d-flex flex-column gap-3">
          <p class="text-neutral-700 fs-7 fw-medium">
            {{
              $t("dataAnalyzer.currentConditionDetail.C5", {
                X1: injectedClimate?.get()?.carbon_storage.carbon_storage_plain,
              })
            }}
            <!-- The area hosts an extensive carbon sinks that currently stores
            {{ injectedClimate?.get()?.carbon_storage.carbon_storage_plain }} of
            tons CO2e adding to the vital fight against global warming. -->
          </p>
          <!-- <p class="text-neutral-700 fs-7 fw-medium">
            UNREGISTERED COPY
            Moreover, this figure represents only
            <span class="fw-bolder">5.59%</span> of the total unrealized
            potential of carbon storage within the selected area, which amounts
            to <span class="fw-bolder">1,519,570.00 tCO2e!</span>
          </p> -->
        </div>
      </div>
    </section>

    <!-- SECTION 3 -->
    <section :class="isModal ? 'px-4 mb-4' : ''" class="">
      <h6 class="mb-4 fs-6-5">
        {{ $t("dataAnalyzer.currentCondition.C7") }}
        <Popper placement="bottom-end">
          <Icon
            name="ph:info"
            style="margin-bottom: 2px; height: 30px; width: 30px"
            class="pointer"
          />
          <template #content>
            <div
              class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
            >
              {{ $t("information.C3") }}
            </div>
          </template>
        </Popper>
      </h6>
      <div class="row g-4">
        <div class="col-md-6">
          <div
            class="mb-1 pl-2 border-5 border-start mb-3"
            style="border-color: rgba(69, 145, 197, 1) !important"
          >
            <h6 class="">
              {{ $t("dataAnalyzer.currentCondition.C6") }}
              <!-- <Popper placement="bottom-end">
                <Icon name="ph:info" style="margin-bottom: 2px" class="pointer" />
                <template #content>
                  <div
                    class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                  >
                    {{ $t("information.C2") }}
                  </div>
                </template>
              </Popper> -->
            </h6>
          </div>
          <div id="temperature-chart" class="mx-auto"></div>
          <div class="d-flex flex-row gap-2 mb-1 mt-3">
            <div class="mt-1">
              <NbsIconConditionDetailTemperature
                filled
                style="width: 40px; height: 40px; margin-bottom: 2px"
              />
            </div>
            <p class="fs-8 text-green-darker">
              {{
                $t("dataAnalyzer.currentConditionDetail.C3", {
                  X1: injectedClimate?.get()?.temperature.min,
                  X2: injectedClimate?.get()?.temperature.max,
                  X3: injectedClimate?.get()?.temperature.mean,
                })
              }}
            </p>
          </div>
        </div>
        <div class="col-md-6">
          <div
            class="mb-1 pl-2 border-5 border-start mb-3"
            style="border-color: rgba(18, 94, 146, 1) !important"
          >
            <h6 class="">
              {{ $t("dataAnalyzer.currentCondition.C2") }}
              <!-- <Popper placement="bottom-end">
                <Icon name="ph:info" style="margin-bottom: 2px" class="pointer" />
                <template #content>
                  <div
                    class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                  >
                    {{ $t("information.C1") }}
                  </div>
                </template>
              </Popper> -->
            </h6>
          </div>
          <div id="precipitation-chart" class="mx-auto"></div>
          <div class="d-flex flex-row gap-2 mb-1 mt-3">
            <div class="mt-1">
              <NbsIconConditionDetailRain
                filled
                style="width: 40px; height: 40px; margin-bottom: 2px"
              />
            </div>
            <!-- <h6 class="fs-6-5 mb-1">
              {{ $t("dataAnalyzer.currentCondition.C2") }}
              <Popper placement="bottom-end">
                <Icon
                  name="ph:info"
                  style="margin-bottom: 2px"
                  class="pointer"
                />
                <template #content>
                  <div
                    class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                  >
                    {{ $t("information.C1") }}
                  </div>
                </template>
              </Popper>
            </h6> -->

            <p class="fs-8 text-green-darker">
              {{
                $t("dataAnalyzer.currentConditionDetail.C4", {
                  X1: injectedClimate?.get()?.precipitation.min,
                  X2: injectedClimate?.get()?.precipitation.max,
                  X3: injectedClimate?.get()?.precipitation.mean,
                })
              }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 4 -->
    <section :class="isModal ? 'px-4' : ''" class="">
      <div class="row g-3 mt-2">
        <div
          class="col-md-6 border border-1 rounded-3 p-4"
          style="border-color: rgba(219, 34, 34, 1) !important"
        >
          <div class="d-flex flex-row gap-2 align-items-center mb-1">
            <!-- <NbsIconConditionDetailFire
              filled
              style="width: 25px; height: 25px; margin-bottom: 2px"
            /> -->
            <h6 class="fs-6-5 mb-1 text-neutral-800">
              {{ $t("dataAnalyzer.currentConditionDetail.C10") }}
              <Popper placement="bottom-end">
                <Icon
                  name="ph:info"
                  style="margin-bottom: 2px; height: 30px; width: 30px"
                  class="pointer"
                />
                <template #content>
                  <div
                    class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                  >
                    {{ $t("information.C4") }}
                  </div>
                </template>
              </Popper>
            </h6>
          </div>
          <p class="fs-8 text-green-darker mb-2">
            <!-- UNUSED COPY -->
            <!-- {{
              $t("dataAnalyzer.currentConditionDetail.C11")
            }} -->
            {{ $t("dataAnalyzer.currentConditionDetail.SI15") }}
          </p>
          <div class="d-flex flex-row gap-3">
            <NbsIconConditionDetailFire
              filled
              style="width: 82px; height: 82px; margin-bottom: 2px"
            />
            <div class="d-flex flex-column">
              <p class="text-error-500 fs-1 fw-semibold lh-120">
                {{
                  numberThousandSeparator(
                    injectedClimate?.get()?.burned_area.burn_area,
                  )
                }}
                ha
              </p>
              <p class="text-neutral-900 fw-medium fs-7">
                {{ $t("dataAnalyzer.currentConditionDetail.C13") }}
              </p>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div id="burned-area-chart" class="mx-auto"></div>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.bg-section {
  background: url("assets/images/condition-detail/bg-climate.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  height: 1400px;
}

#burned-area-chart,
#precipitation-chart,
#temperature-chart {
  width: 450px;
  height: 180px;
}
</style>
