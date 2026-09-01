<script lang="ts">
import { type EChartsType } from "echarts/core";
import { initAgeGroup, initGenderProportion } from "./chartRenderer";
import {
  AGE_GROUP_OPTION,
  GENDER_PROPORTION_CHART_OPTION,
} from "./chartConstant";

import {
  peopleProvider,
  siteInformationProvider,
  TSiteInformationProvider,
  type TPeopleProvider,
} from "~/components/map/provider";
import type {
  PeopleDto,
  PeopleGeneralDto,
} from "~/components/map/data-analyzer/3-current-condition/people";

export default defineNuxtComponent({
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
  },
  data() {
    return {
      genderProportionChart: null as EChartsType | null,
      ageGroupChart: null as EChartsType | null,
      // waterChart: null as EChartsType | null,
      // economicChart: null as EChartsType | null,
    };
  },
  setup() {
    const injectedPeople =
      inject<TPeopleProvider<PeopleGeneralDto>>(peopleProvider);
    const injectedSiteInformation = inject<TSiteInformationProvider>(
      siteInformationProvider,
    );

    return {
      injectedPeople,
      injectedSiteInformation,
    };
  },
  mounted() {
    if (
      process.browser &&
      this.peopleInject &&
      !this.$data.genderProportionChart &&
      !this.$data.ageGroupChart
      // !this.$data.waterChart &&
      // !this.$data.economicChart
    ) {
      this.$data.genderProportionChart = initGenderProportion(
        document.getElementById("gender-chart"),
        GENDER_PROPORTION_CHART_OPTION(
          [
            this.injectedPeople?.get()?.demography?.pria,
            this.injectedPeople?.get()?.demography?.wanita,
            (this.injectedPeople?.get()?.demography?.pria ?? 0) +
              (this.injectedPeople?.get()?.demography?.wanita ?? 0),
          ],
          this.$t("dataAnalyzer.currentCondition.P4"),
        ),
      );

      this.$data.ageGroupChart = initAgeGroup(
        document.getElementById("age-chart"),
        AGE_GROUP_OPTION([
          this.injectedPeople?.get()?.demography?.u_10_30,
          this.injectedPeople?.get()?.demography?.u_31_50,
          this.injectedPeople?.get()?.demography?.u_a50,
        ]),
      );

      // const waterChart = initWater(
      //   document.getElementById("water-chart"),
      //   WATER_OPTION,
      // );
      // this.$data.waterChart = waterChart;

      // const economicChart = initEconomic(
      //   document.getElementById("economic-activity-chart"),
      //   ECONOMIC_OPTION,
      // );
      // this.$data.economicChart = economicChart;
    }
  },
  beforeUnmount() {
    this.$data?.genderProportionChart?.dispose();
    this.$data?.ageGroupChart?.dispose();
  },
  computed: {
    peopleInject(): PeopleDto | undefined {
      return this.injectedPeople?.get() ?? undefined;
    },
    surfaceWater() {
      return this.injectedPeople?.get()?.water?.surface_water?.toFixed(2) ?? 0;
    },
  },
  watch: {
    peopleInject(val: PeopleDto) {
      if (
        process.browser &&
        val &&
        !this.$data.genderProportionChart &&
        !this.$data.ageGroupChart
        // !this.$data.waterChart &&
        // !this.$data.economicChart
      ) {
        this.$data.genderProportionChart = initGenderProportion(
          document.getElementById("gender-chart"),
          GENDER_PROPORTION_CHART_OPTION(
            [
              this.injectedPeople?.get()?.demography?.pria,
              this.injectedPeople?.get()?.demography?.wanita,
              (this.injectedPeople?.get()?.demography?.pria ?? 0) +
                (this.injectedPeople?.get()?.demography?.wanita ?? 0),
            ],
            this.$t("dataAnalyzer.currentCondition.P4"),
          ),
        );

        this.$data.ageGroupChart = initAgeGroup(
          document.getElementById("age-chart"),
          AGE_GROUP_OPTION([
            this.injectedPeople?.get()?.demography?.u_10_30,
            this.injectedPeople?.get()?.demography?.u_31_50,
            this.injectedPeople?.get()?.demography?.u_a50,
          ]),
        );

        // const waterChart = initWater(
        //   document.getElementById("water-chart"),
        //   WATER_OPTION,
        // );
        // this.$data.waterChart = waterChart;

        // const economicChart = initEconomic(
        //   document.getElementById("economic-activity-chart"),
        //   ECONOMIC_OPTION,
        // );
        // this.$data.economicChart = economicChart;
      }
    },
  },
});
</script>

<template>
  <div
    id="currentConditionDetailPeople"
    class="text-green-darker"
    :class="isModal ? 'bg-section pt-5' : ''"
  >
    <!-- SECTION 1 -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <!-- <div :class="isModal ? 'mb-5' : 'd-none'">
        <h5 class="fw-bold text-neutral-900 text-center">
          {{ $t("dataAnalyzer.currentCondition.P1") }}
        </h5>
        <hr class="border-2 mx-auto max-w-4xs w-100 opacity-100" />
      </div> -->
      <div class="row g-3 text-white">
        <div class="col-md-6 all-center">
          <div
            class="rounded-3 p-3 shadow-sm bg-orange-primary h-100 w-100 max-w-xxs"
          >
            <h6 class="mb-3">
              {{ $t("dataAnalyzer.currentCondition.P3") }}
              <Icon name="ph:info" style="margin-bottom: 2" />
            </h6>
            <div class="d-flex gap-3 align-items-center">
              <div id="gender-chart"></div>
              <div class="flex-1 d-flex flex-column gap-3">
                <div class="d-flex gap-1 align-items-center">
                  <NbsIconConditionDetailMan
                    filled
                    style="width: 25px; height: auto"
                  />
                  <div class="flex-1">
                    <p class="fw-semibold fs-8">
                      {{
                        injectedPeople
                          ?.get()
                          ?.demography.pria.toLocaleString("en")
                      }}
                      {{ $t("dataAnalyzer.currentCondition.P4") }} ({{
                        injectedPeople?.get()?.demography.pria_pct.toFixed(2)
                      }}%)
                    </p>
                    <p class="fs-9 fw-medium text-white">
                      {{ $t("dataAnalyzer.currentCondition.P5") }}
                    </p>
                  </div>
                </div>
                <div class="d-flex gap-1 align-items-center">
                  <NbsIconConditionDetailWoman
                    filled
                    style="width: 25px; height: auto"
                  />
                  <div class="flex-1">
                    <p class="fw-semibold fs-8">
                      {{
                        injectedPeople
                          ?.get()
                          ?.demography.wanita.toLocaleString("en")
                      }}
                      {{ $t("dataAnalyzer.currentCondition.P4") }} ({{
                        injectedPeople?.get()?.demography.wanita_pct.toFixed(2)
                      }}%)
                    </p>
                    <p class="fs-9 fw-medium text-white">
                      {{ $t("dataAnalyzer.currentCondition.P6") }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6 all-center">
          <div
            class="rounded-3 p-3 shadow-sm bg-orange-primary h-100 w-100 max-w-xxs"
          >
            <h6 class="mb-3">
              {{ $t("dataAnalyzer.currentCondition.P7") }}
              <Icon name="ph:info" style="margin-bottom: 2" />
            </h6>
            <div class="d-flex gap-3 align-items-center">
              <div class="d-flex flex-column justify-content-center gap-2">
                <div class="d-flex gap-1">
                  <p class="fs-9 fw-semibold" style="width: 40px">10-30</p>
                  <p class="fs-9">
                    {{
                      injectedPeople
                        ?.get()
                        ?.demography?.u_10_30.toLocaleString("en")
                    }}
                    {{ $t("dataAnalyzer.currentCondition.P4") }}
                  </p>
                </div>
                <div class="d-flex gap-1">
                  <p class="fs-9 fw-semibold" style="width: 40px">31-50</p>
                  <p class="fs-9">
                    {{
                      injectedPeople
                        ?.get()
                        ?.demography?.u_31_50.toLocaleString("en")
                    }}
                    {{ $t("dataAnalyzer.currentCondition.P4") }}
                  </p>
                </div>
                <div class="d-flex gap-1">
                  <p class="fs-9 fw-semibold" style="width: 40px">>50</p>
                  <p class="fs-9">
                    {{
                      injectedPeople
                        ?.get()
                        ?.demography?.u_a50.toLocaleString("en")
                    }}
                    {{ $t("dataAnalyzer.currentCondition.P4") }}
                  </p>
                </div>
              </div>
              <div id="age-chart"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2 -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <h6 class="mb-3">
        {{ $t("dataAnalyzer.currentCondition.P2") }}
        <Icon name="ph:info" style="margin-bottom: 2" />
      </h6>
      <p class="fs-8">
        {{
          $t("dataAnalyzer.currentConditionDetail.P1", {
            X1: injectedPeople?.get()?.demography.district,
            X2: injectedPeople?.get()?.demography.province,
            X3:
              injectedPeople
                ?.get()
                ?.demography.population.toLocaleString("en") ?? 0,
            X4:
              injectedPeople
                ?.get()
                ?.demography.household.toLocaleString("en") ?? 0,
            X5: injectedPeople?.get()?.demography.density ?? 0,
            X6: injectedPeople?.get()?.demography.population_growth ?? 0,
            X7: injectedPeople?.get()?.demography.migrated ?? 0,
          })
        }}
      </p>
    </section>

    <!-- SECTION 3 -->
    <section :class="isModal ? 'px-4' : ''">
      <div class="row g-3 mb-5">
        <div class="col-sm-4 order-sm-first order-last">
          <h6 class="mb-3">
            {{ $t("dataAnalyzer.currentCondition.P11") }}
            <Icon name="ph:info" style="margin-bottom: 2" />
          </h6>
          <div
            v-if="injectedPeople?.get()?.ethnicity.length"
            class="fs-8 fw-regular lh-145 mb-1"
          >
            {{ $t("dataAnalyzer.currentCondition.P12") }}
          </div>
          <div v-else class="fs-8 fw-regular lh-145 mb-1">
            {{ $t("dataAnalyzer.currentCondition.P13") }}
          </div>
          <ul
            v-if="injectedPeople?.get()?.ethnicity.length"
            class="m-0 p-0 ps-2 fs-8 fw-regular lh-145 d-flex flex-row flex-wrap col-8"
          >
            <li
              v-for="ethnicity in injectedPeople?.get()?.ethnicity"
              :key="ethnicity"
              class="d-inline col-6"
            >
              &#8227; {{ ethnicity }}
            </li>
          </ul>
        </div>
        <div class="col-sm-8">
          <img
            src="@/assets/images/condition-detail/ethnicity.png"
            alt="ethnicity"
            class="rounded-3 shadow-sm w-100"
          />
        </div>
      </div>
    </section>

    <!-- SECTION 4 -->
    <section class="mb-5 text-white" :class="isModal ? 'px-4' : ''">
      <div class="row g-3">
        <div class="col-md-6">
          <div class="rounded-3 bg-orange-primary p-3 h-100 shadow-sm">
            <h6 class="mb-2">
              {{ $t("dataAnalyzer.currentCondition.P22") }}
              <Icon name="ph:info" style="margin-bottom: 2" />
            </h6>
            <p class="fs-9 mb-3">
              {{
                $t("dataAnalyzer.currentConditionDetail.P2", {
                  X1: injectedSiteInformation?.get()?.administrative_boundaries
                    .district,
                  X2: injectedPeople
                    ?.get()
                    ?.education.junior.toLocaleString("en"),
                  X3: injectedPeople
                    ?.get()
                    ?.education.university.toLocaleString("en"),
                })
              }}
            </p>
            <div class="row g-3">
              <div class="col-6">
                <NbsIconConditionDetailTie
                  filled
                  style="width: auto; height: 40px"
                  class="ms-2 mb-1"
                />
                <p class="fs-8 fw-light mb-2">
                  {{ $t("dataAnalyzer.currentConditionDetail.P3") }}
                </p>
                <div
                  class="rounded-3 bg-tertiary-600 text-center p-2 shadow-sm"
                >
                  {{
                    injectedPeople?.get()?.education.junior.toLocaleString("en")
                  }}
                  {{ $t("dataAnalyzer.currentCondition.P4") }}
                </div>
              </div>
              <div class="col-6">
                <NbsIconConditionDetailGraduationHat
                  filled
                  style="width: auto; height: 40px"
                />
                <p class="fs-8 fw-light mb-2">
                  {{ $t("dataAnalyzer.currentConditionDetail.P4") }}
                </p>
                <div
                  class="rounded-3 bg-tertiary-600 text-center p-2 shadow-sm"
                >
                  {{
                    injectedPeople
                      ?.get()
                      ?.education.university.toLocaleString("en")
                  }}
                  {{ $t("dataAnalyzer.currentCondition.P4") }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="rounded-3 bg-orange-primary p-3 h-100 shadow-sm">
            <h6 class="mb-2">
              {{ $t("dataAnalyzer.currentCondition.P8") }}
              <Icon name="ph:info" style="margin-bottom: 2" />
            </h6>
            <div class="row mb-3">
              <div class="col-7">
                <p class="fs-9">
                  {{
                    $t("dataAnalyzer.currentConditionDetail.P2", {
                      X1: injectedSiteInformation?.get()
                        ?.administrative_boundaries.district,
                      X2: injectedPeople
                        ?.get()
                        ?.employment.pengangguran_pct.toFixed(2),
                      X3: Math.round(
                        injectedPeople?.get()?.employment.pengangguran ?? 0,
                      ).toLocaleString("en"),
                    })
                  }}
                </p>
              </div>
              <div class="col-5">
                <p class="rounded-3 bg-tertiary-600 text-center p-2 fs-8 h-100">
                  {{
                    injectedPeople?.get()?.employment.pengangguran.toFixed(2)
                  }}%{{ " " }}
                  {{ $t("dataAnalyzer.currentConditionDetail.P6") }}
                </p>
              </div>
            </div>
            <div class="d-flex gap-3 align-items-center">
              <NbsIconConditionDetailJobCategory
                filled
                style="width: 80px; height: auto"
              />
              <div class="flex-1">
                <p class="fs-8 fw-bold mb-1">
                  {{ $t("dataAnalyzer.currentConditionDetail.P7") }}
                </p>
                <p class="fs-9">
                  {{
                    $t("dataAnalyzer.currentConditionDetail.P8", {
                      X1: injectedSiteInformation?.get()
                        ?.administrative_boundaries.district,
                      X2: injectedPeople
                        ?.get()
                        ?.employment.top_3_sektor.join(", "),
                    })
                  }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION WATER -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div class="rounded-3 p-3 shadow-sm bg-orange-primary text-white">
        <div class="row g-3">
          <div class="col-lg-5">
            <h6 class="mb-2">
              {{ $t("dataAnalyzer.currentCondition.P17") }}
              <Icon name="ph:info" style="margin-bottom: 2" />
            </h6>
            <p class="fs-8">
              {{
                $t("dataAnalyzer.currentConditionDetail.P9", {
                  X1: injectedSiteInformation?.get()?.administrative_boundaries
                    .district,
                  X2: injectedPeople?.get()?.water.water_yield ?? 0,
                  X3:
                    injectedPeople?.get()?.water?.surface_water?.toFixed(2) ??
                    0,
                  X4:
                    injectedPeople?.get()?.water?.ground_water?.toFixed(2) ?? 0,
                  X5: injectedPeople?.get()?.water?.other?.toFixed(2) ?? 0,
                })
              }}
            </p>
          </div>
          <div class="col-lg-4 all-center flex-column">
            <p class="fw-bold fs-8">
              {{ $t("dataAnalyzer.currentConditionDetail.P10") }}
            </p>
            <div class="d-flex gap-3">
              <NbsIconConditionDetailWater
                filled
                style="height: 150px; width: 110px"
              />
              <div class="flex-1 pt-2">
                <p class="fw-bold fs-8">{{ surfaceWater }}%</p>
                <p class="fs-9">
                  {{ $t("dataAnalyzer.currentCondition.P20") }}
                </p>
                <p class="fw-bold fs-8">
                  {{
                    injectedPeople?.get()?.water?.ground_water?.toFixed(2) ?? 0
                  }}%
                </p>
                <p class="fs-9">
                  {{ $t("dataAnalyzer.currentCondition.P21") }}
                </p>
                <p class="fw-bold fs-8">
                  {{ injectedPeople?.get()?.water?.other?.toFixed(2) ?? 0 }}%
                </p>
                <p class="fs-9">
                  {{ $t("dataAnalyzer.currentCondition.P19") }}
                </p>
              </div>
            </div>
          </div>
          <div class="col-lg-3">
            <div
              class="bg-tertiary-600 all-center flex-column text-center p-3 rounded-3 h-100"
            >
              <p class="fs-9 mb-3">
                {{ $t("dataAnalyzer.currentConditionDetail.P11") }}
              </p>
              <h5>
                {{ injectedPeople?.get()?.water?.water_yield ?? 0 }}
                m
                <sup>3</sup>
              </h5>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION INCOME -->
    <!-- <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div class="row g-3">
        <div class="col-md-7">
          <h6 class="mb-2">
            Income
            <Icon name="ph:info" style="margin-bottom: 2" />
          </h6>
          <p class="fs-8">
            The net income of people living in the country is [$][X] per capita.
            In 2023, the GDP of the province averagely contributed by
            agriculture, forestry, and fishery [$][X]; mining [$][X]; processing
            industry [$][X]; electricity and gas [$][X]; water, waste, and
            recyclinge industry [$][X]; construction [$][X]; large and small
            trading [$][X]; transportation and warehouse [$][X]; accommodation
            [$][X]; finance and insurance [$][X]; real estate [$][X]; company
            service [$][X]; government administration-security-social security
            [$][X] $; education [$][X]; health [$][X]; and other services
            [$][X].
          </p>
        </div>
        <div class="col-md-5">
          <div class="rounded-3 p-3 shadow-sm bg-neutral-100">
            <div class="row g-3">
              <div class="col-6">
                <NbsIconConditionDetailIncome
                  filled
                  style="width: 40px; height: auto"
                />
                <p class="fs-8 mt-1">
                  {{ $t("dataAnalyzer.currentConditionDetail.P12") }}
                </p>
                <h5>$ 222.3</h5>
              </div>
              <div class="col-6">
                <NbsIconConditionDetailCapita
                  filled
                  style="width: 40px; height: auto"
                />
                <p class="fs-8 mt-1">
                  {{ $t("dataAnalyzer.currentConditionDetail.P13") }}
                </p>
                <h5>$ 255.5</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section> -->

    <!-- SECTION HEALTH -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div class="rounded-3 shadow-sm mb-5 pb-4">
        <div class="bg-orange-primary p-3 text-white rounded-top-3">
          <h6>
            {{ $t("dataAnalyzer.currentCondition.P14") }}
            <Icon name="ph:info" style="margin-bottom: 2" />
          </h6>
        </div>
        <div class="p-3 bg-neutral-100 rounded-bottom-3">
          <div class="row g-3">
            <div class="col-md-2 col-3">
              <div class="bg-white rounded-3 all-center flex-column p-1 h-100">
                <h1>{{ injectedPeople?.get()?.health.facilities }}</h1>
                <p class="fs-9 text-center">
                  {{ $t("dataAnalyzer.currentCondition.P15") }}
                </p>
              </div>
            </div>
            <div class="col-md-4 col-9">
              <p class="fs-9 mb-2">
                {{
                  $t("dataAnalyzer.currentConditionDetail.P14", {
                    X1: injectedPeople?.get()?.health.facilities ?? 0,
                    X2: injectedPeople?.get()?.demography.district,
                  })
                }}
              </p>
              <div class="d-flex justify-content-center">
                <NbsIconConditionDetailHealthFacility
                  filled
                  style="width: 90px; height: auto"
                />
              </div>
            </div>
            <div class="col-md-2 col-3">
              <div class="bg-white rounded-3 all-center flex-column p-1 h-100">
                <h1>{{ injectedPeople?.get()?.health.med_work }}</h1>
                <p class="fs-9 text-center">
                  {{ $t("dataAnalyzer.currentCondition.P16") }}
                </p>
              </div>
            </div>
            <div class="col-md-4 col-9">
              <p class="fs-9">
                {{
                  $t("dataAnalyzer.currentConditionDetail.P15", {
                    X1: injectedPeople?.get()?.demography.district,
                    X2: injectedPeople?.get()?.health.med_work ?? 0,
                  })
                }}
              </p>
              <NbsIconConditionDetailHealthPeoples
                filled
                style="width: 200px; height: auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION COMMODITY -->
    <!-- <section :class="isModal ? 'px-4' : ''" class="pb-5">
      <h6 class="mb-2">
        Commodity
        <Icon name="ph:info" style="margin-bottom: 2" />
      </h6>
      <p class="fs-8 mb-2">
        The district/ city of [name district/ city] gain the revenue from the
        horticulture such as
      </p>
      <div class="row g-3 fs-9">
        <div class="col-md-6">
          <ul>
            <li>[fishery commodity 3] for [X] $ per year;</li>
            <li>plantation [plantation commodity 1] for [X] $ per year,</li>
            <li>[plantation commodity 2] for [X] $ per year,</li>
            <li>[plantation commodity 3] for [X] $ per year;</li>
            <li>farm (farm commodity 1] for [X] $ per year,</li>
            <li>
              (farm commodity 2] for, (farm commodity 3] for [X] $ per year;
            </li>
            <li>and crops such as [crop commodity 1] for [X] $ per year,</li>
            <li>[crop commodity 2] for [X] $ per year,</li>
            <li>and [crop commodity 3] for [X] $ per year.</li>
          </ul>
        </div>
        <div class="col-md-6">
          <ul>
            <li>[horticulture commodity 1] for [X] $ per year,</li>
            <li>[horticulture commodity 2] for [X] $ per year,</li>
            <li>[horticulture commodity 3] for [X] $ per year;</li>
            forestry such as [forestry commodity 1] for [X] $ per year,
            <li>[forestry commodity 2] for [X] $ per year ,</li>
            <li>and [forestry commodity 3] for [X] $ per year ;</li>
            <li>fishery [fishery commodity 1] for [X] $ per year,</li>
            <li>[fishery commodity 2] for [X] $ per year,</li>
          </ul>
        </div>
      </div>
    </section> -->
  </div>
</template>

<style lang="scss" scoped>
.bg-section {
  background: url("assets/images/condition-detail/bg-people.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  height: 1000px;
}

#gender-chart {
  width: 140px;
  height: 140px;
}

#age-chart {
  width: 180px;
  height: 150px;
}
</style>
