<script lang="ts">
import Highcharts, { SeriesColumnOptions } from "highcharts";
import SeriesLabel from "highcharts/modules/series-label.js";
// import {
//   peopleProvider,
//   type TPeopleProvider,
// } from "~/components/map/provider";

import { PeopleVietDto } from "..";

import { useAuthStore } from "~/store/auth";
import { peopleProvider, TPeopleProvider } from "~/components/map/provider";

import AirEceranyangdibeli from "assets/images/data-analyzer/drink-source/Air Eceran yang dibeli.png";
import AirIsiUlang from "assets/images/data-analyzer/drink-source/Air Isi Ulang.png";
import AirKemasan from "assets/images/data-analyzer/drink-source/Air Kemasan.png";
import AirLedengatauPerpipaan from "assets/images/data-analyzer/drink-source/Air Ledeng atau Perpipaan.png";
import AirPermukaan from "assets/images/data-analyzer/drink-source/Air Permukaan.png";
import HidranAir from "assets/images/data-analyzer/drink-source/Hidran Air.png";
import MataAirTerlindungi from "assets/images/data-analyzer/drink-source/Mata Air Terlindungi.png";
import MataAirtidakterlindungi from "assets/images/data-analyzer/drink-source/Mata Air tidak terlindungi.png";
import PenampunganAirHujan from "assets/images/data-analyzer/drink-source/Penampungan Air Hujan.png";
import SumurBor from "assets/images/data-analyzer/drink-source/Sumur Bor.png";
import SumurGaliTerlindung from "assets/images/data-analyzer/drink-source/Sumur Gali Terlindung.png";
import SumurGaliTidakTerlindung from "assets/images/data-analyzer/drink-source/Sumur Gali Tidak Terlindung.png";
import TerminalAir from "assets/images/data-analyzer/drink-source/Terminal Air.png";

import Cereal from "assets/images/data-analyzer/commodities/people-commodity-cereal.png";
import AquacultureFish from "assets/images/data-analyzer/commodities/people-commodity-aquaculture-fish.png";
import AutumnPaddy from "assets/images/data-analyzer/commodities/people-commodity-autumn-paddy.png";
import Buffalo from "assets/images/data-analyzer/commodities/people-commodity-buffalo.png";
import Cassava from "assets/images/data-analyzer/commodities/people-commodity-cassava.png";
import Cow from "assets/images/data-analyzer/commodities/people-commodity-cow.png";
import Crops from "assets/images/data-analyzer/commodities/people-commodity-crops.png";
import FisheryFish from "assets/images/data-analyzer/commodities/people-commodity-fishery-fish.png";
import Fishery from "assets/images/data-analyzer/commodities/people-commodity-fishery.png";
import Forestry from "assets/images/data-analyzer/commodities/people-commodity-forestry.png";
import Fruit from "assets/images/data-analyzer/commodities/people-commodity-fruit.png";
import Livestock from "assets/images/data-analyzer/commodities/people-commodity-livestock.png";
import MaizeCorn from "assets/images/data-analyzer/commodities/people-commodity-maize-corn.png";
import Orange from "assets/images/data-analyzer/commodities/people-commodity-orange.png";
import Peanut from "assets/images/data-analyzer/commodities/people-commodity-peanut.png";
import Pig from "assets/images/data-analyzer/commodities/people-commodity-pig.png";
import Poultry from "assets/images/data-analyzer/commodities/people-commodity-poultry.png";
import SeaFish from "assets/images/data-analyzer/commodities/people-commodity-sea-fish.png";
import Shrimp from "assets/images/data-analyzer/commodities/people-commodity-shrimp.png";
import SpringPaddy from "assets/images/data-analyzer/commodities/people-commodity-spring-paddy.png";
import Sugarcane from "assets/images/data-analyzer/commodities/people-commodity-sugarcane.png";
import SweetPotato from "assets/images/data-analyzer/commodities/people-commodity-sweet-potato.png";
import Tea from "assets/images/data-analyzer/commodities/people-commodity-tea.png";
import WinterPaddy from "assets/images/data-analyzer/commodities/people-commodity-winter-paddy.png";
import Wood from "assets/images/data-analyzer/commodities/people-commodity-wood.png";

export default defineNuxtComponent({
  setup() {
    SeriesLabel?.(Highcharts);

    const config = useRuntimeConfig();
    const injectedPeople =
      inject<TPeopleProvider<PeopleVietDto>>(peopleProvider);
    const auth = useAuthStore();

    const industryColorArr = [
      "#129285",
      "#2CAC9F",
      "#45C5B8",
      "#73D4CA",
      "#A2E2DC",
      "#DAEDE9",
    ];

    const drinkSourceMappingArr = [
      {
        label: "Air Eceran yang dibeli",
        url: AirEceranyangdibeli,
      },
      {
        label: "Air Isi Ulang",
        url: AirIsiUlang,
      },
      {
        label: "Air Kemasan",
        url: AirKemasan,
      },
      {
        label: "Air Ledeng/Perpipaan",
        url: AirLedengatauPerpipaan,
      },
      {
        label: "Air Permukaan",
        url: AirPermukaan,
      },
      {
        label: "Hidran Air",
        url: HidranAir,
      },
      {
        label: "Mata Air Terlindungi",
        url: MataAirTerlindungi,
      },
      {
        label: "Mata Air tidak terlindungi",
        url: MataAirtidakterlindungi,
      },
      {
        label: "Penampungan Air Hujan",
        url: PenampunganAirHujan,
      },
      {
        label: "Sumur bor/pompa",
        url: SumurBor,
      },
      {
        label: "Sumur Gali Terlindung",
        url: SumurGaliTerlindung,
      },
      {
        label: "Sumur Gali Tidak Terlindung",
        url: SumurGaliTidakTerlindung,
      },
      {
        label: "Terminal Air",
        url: TerminalAir,
      },
    ];

    const commodityMappingArr = [
      {
        key: "cereals",
        url: Cereal,
      },
      {
        key: "aquaculture_fish",
        url: AquacultureFish,
      },
      {
        key: "autumn_paddy",
        url: AutumnPaddy,
      },
      {
        key: "buffaloes",
        url: Buffalo,
      },
      {
        key: "cassava",
        url: Cassava,
      },
      {
        key: "cattle_cow",
        url: Cow,
      },
      {
        key: "crops",
        url: Crops,
      },
      {
        key: "fishery_caught",
        url: FisheryFish,
      },
      {
        key: "fishery",
        url: Fishery,
      },
      {
        key: "forestry",
        url: Forestry,
      },
      {
        key: "fruits",
        url: Fruit,
      },
      {
        key: "livestock",
        url: Livestock,
      },
      {
        key: "maize_corn",
        url: MaizeCorn,
      },
      {
        key: "orange",
        url: Orange,
      },
      {
        key: "peanut",
        url: Peanut,
      },
      {
        key: "pig",
        url: Pig,
      },
      {
        key: "poultry",
        url: Poultry,
      },
      {
        key: "caught_sea",
        url: SeaFish,
      },
      {
        key: "shrimp",
        url: Shrimp,
      },
      {
        key: "spring_paddy",
        url: SpringPaddy,
      },
      {
        key: "sugarcane",
        url: Sugarcane,
      },
      {
        key: "sweet_potatos",
        url: SweetPotato,
      },
      {
        key: "tea",
        url: Tea,
      },
      {
        key: "winter_paddy",
        url: WinterPaddy,
      },
      {
        key: "wood",
        url: Wood,
      },
    ];

    const waterSourceMappingArr = [
      "#072336",
      "#0b3755",
      "#0f4b74",
      "#125E92",
      "#4884ad",
      "#7eaac8",
      "#b4d0e3",
      "#e8f4fc",
    ];

    const ageColorArr = ["#FF925C", "#C96432", "#7D3E1F"];

    return {
      apiUrl: config.public.apiUrl,
      injectedPeople,
      auth,
      industryColorArr,
      drinkSourceMappingArr,
      waterSourceMappingArr,
      ageColorArr,
      commodityMappingArr,
    };
  },
  computed: {
    industryOptionsComp() {
      const temp = {
        chart: {
          type: "pie",
          custom: {},
          margin: [0, 0, 0, 0],
          height: "150",
        },
        title: {
          text: "National Industries",
          verticalAlign: "middle",
          floating: true,
          style: {
            fontSize: 13,
          },
        },
        tooltip: {
          formatter: function () {
            return "<b>" + this.point.name + "</b><br/>Value: " + "" + this.y;
          },
        },
        colors: this.industryColorArr,
        series: [
          {
            colorByPoint: true,
            innerSize: "75%",
            size: "100%",
            enableMouseTracking: false,
            data: this.injectedPeople
              ?.get()
              ?.country_specific.economy.gdp_industries.map((item, index) => ({
                name: item.category,
                y: item.value,
                // color: this.industryColorArr[index],
              })),
          },
        ],
        plotOptions: {
          pie: {
            allowPointSelect: true,
            cursor: "pointer",
            dataLabels: {
              enabled: false,
            },
            // size: 10,
          },
        },
      } as Highcharts.Options;

      return temp;
    },
    employmentChartComp() {
      const underemployment = this.injectedPeople
        ?.get()
        ?.country_specific.employment.trend_chart.map(
          (item) => item.underemployment,
        );
      const unemployment = this.injectedPeople
        ?.get()
        ?.country_specific.employment.trend_chart.map(
          (item) => item.unemployment,
        );
      const employment = this.injectedPeople
        ?.get()
        ?.country_specific.employment.trend_chart.map(
          (item) => item.employment,
        );
      const year = this.injectedPeople
        ?.get()
        ?.country_specific.employment.trend_chart.map((item) => item.year);

      const temp = {
        chart: {
          type: "area",
          custom: {},
          height: "350",
          backgroundColor: "transparent",
        },
        title: {
          text: undefined,
        },
        yAxis: {
          title: {
            text: undefined,
          },
          ceiling: 100,
          labels: {
            formatter: function () {
              return `${this.value}%`;
            },
          },
        },
        xAxis: {
          labels: {
            style: {
              fontSize: "10px",
            },
          },
        },
        tooltip: {
          shared: true,
          valueSuffix: "%",
        },

        plotOptions: {
          series: {
            pointStart: year?.[0],
            enableMouseTracking: false,
          },
          area: {
            stacking: "normal",
            lineColor: "#666666",
            lineWidth: 1,
            marker: {
              enabled: false,
            },
          },
        },

        series: [
          {
            name: "Unemployment",
            type: "area",
            label: {
              enabled: true,
            },
            data: unemployment,
            color: "#FF925C",
          },
          {
            name: "Underemployment",
            type: "area",
            data: underemployment,
            color: "#C96432",
          },
          {
            name: "Employment",
            type: "area",
            data: employment,
            color: "#7D3E1F",
          },
        ],

        legend: {
          enabled: false,
        },
      } as Highcharts.Options;

      return temp;
    },
  },
});
</script>

<template>
  <section id="current-condition-people">
    <div>
      <!-- SECTION 1 -->
      <div class="mb-3">
        <div class="row g-2">
          <div class="col-6">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <NbsIconDataAnalyzerPeopleTotalPopulation
                filled
                style="width: 40px; height: 40px"
              />
              <span class="text-neutral-800 fs-9 fw-medium"
                >Total Population</span
              >
              <span class="text-tertiary-600 fs-7 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography
                      ?.population_total,
                  )
                }}
                People</span
              >
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <Icon
                name="iconoir:arrow-up-right"
                class="text-tertiary-600"
                filled
                style="height: 40px; width: 40px"
              />
              <span class="text-neutral-800 fs-9 fw-medium">
                Number of Immigrants
              </span>
              <span class="text-tertiary-600 fs-7 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography
                      .immigration_value,
                  )
                }}
                People</span
              >
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <NbsIconDataAnalyzerPeoplePopulationDensity
                filled
                style="width: 40px; height: 40px"
              />
              <span class="text-neutral-800 fs-9 fw-medium">
                Population Density
              </span>
              <span class="text-tertiary-600 fs-7 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography
                      ?.population_density,
                  )
                }}
                people/km2</span
              >
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <Icon
                name="iconoir:arrow-right"
                class="text-tertiary-600"
                filled
                style="height: 40px; width: 40px"
              />
              <span class="text-neutral-800 fs-9 fw-medium">
                Number of Emmigrants
              </span>
              <span class="text-tertiary-600 fs-7 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography
                      .emigration_value,
                  )
                }}
                People</span
              >
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <NbsIconDataAnalyzerPeoplePopulationGrowth
                filled
                style="width: 40px; height: 40px"
              />
              <span class="text-neutral-800 fs-9 fw-medium"
                >Population Growth</span
              >
              <span class="text-tertiary-600 fs-7 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.demography
                      .population_growth_pct,
                  ).toFixed(2)
                }}% /year</span
              >
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <Icon
                name="iconoir:arrow-down-right"
                class="text-tertiary-600"
                filled
                style="height: 40px; width: 40px"
              />
              <span class="text-neutral-800 fs-9 fw-medium">Net-Migration</span>
              <span class="text-tertiary-600 fs-7 fw-semibold">
                {{
                  numberThousandSeparator(
                    Number(
                      injectedPeople?.get()?.country_specific.demography
                        .immigration_value,
                    ) -
                      Number(
                        injectedPeople?.get()?.country_specific.demography
                          .emigration_value,
                      ),
                  )
                }}
                People</span
              >
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 2 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-orange-primary-darker pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Sex Proportion in Vietnam: Male vs Female Population
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the full picture of sex proportion (Male/Female) in the
          jurisdiction
        </p>
      </div>

      <div class="mb-4">
        <div class="d-flex flex-column gap-3">
          <div class="w-100 d-flex flex-row justify-content-between px-3">
            <div class="position-relative" style="filter: brightness(70%)">
              <div
                class="position-absolute w-100 top-0"
                style="filter: brightness(100%); overflow: hidden"
                :style="{
                  height: `${
                    Number(
                      injectedPeople?.get()?.country_specific.demography
                        .population_male_pct,
                    ) * 100
                  }%`,
                }"
              >
                <img
                  src="@/assets/images/data-analyzer/people-viet-male.png"
                  alt="people viet man"
                  height="120px"
                  class="z-1"
                />
              </div>
              <img
                src="@/assets/images/data-analyzer/people-viet-male.png"
                alt="people viet man"
                height="120px"
                class="z-1"
              />
            </div>
            <div class="position-relative" style="filter: brightness(100%)">
              <div
                class="position-absolute w-100 top-0"
                style="filter: grayscale(70%); overflow: hidden"
                :style="{
                  height: `${
                    Number(
                      injectedPeople?.get()?.country_specific.demography
                        .population_female_pct,
                    ) * 100
                  }%`,
                }"
              >
                <img
                  src="@/assets/images/data-analyzer/people-viet-female.png"
                  alt="people viet woman"
                  height="120px"
                />
              </div>
              <img
                src="@/assets/images/data-analyzer/people-viet-female.png"
                alt="people viet woman"
                height="120px"
              />
            </div>
          </div>
          <div class="w-100 d-flex flex-row" style="height: 10px">
            <div
              class="bg-social-dark-brown"
              :style="{
                width: `${
                  Number(
                    injectedPeople?.get()?.country_specific.demography
                      .population_male_pct,
                  ) * 100
                }%`,
              }"
            ></div>
            <div
              class="bg-social-orange"
              :style="{
                width: `${
                  Number(
                    injectedPeople?.get()?.country_specific.demography
                      .population_female_pct,
                  ) * 100
                }%`,
              }"
            ></div>
          </div>
          <div class="w-100 d-flex flex-row justify-content-between">
            <div class="d-flex flex-column">
              <p class="fw-semibold fs-9 text-black">
                {{
                  (
                    Number(
                      injectedPeople?.get()?.country_specific.demography
                        .population_male_pct,
                    ) * 100
                  ).toFixed(2)
                }}% Male
              </p>
              <p class="fw-light fs-10 text-black">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography
                      .population_male,
                  )
                }}
                people
              </p>
            </div>
            <div class="d-flex flex-column text-end">
              <p class="fw-semibold fs-9 text-black">
                {{
                  (
                    Number(
                      injectedPeople?.get()?.country_specific.demography
                        .population_female_pct,
                    ) * 100
                  ).toFixed(2)
                }}% Female
              </p>
              <p class="fw-light fs-10 text-black">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography
                      .population_female,
                  )
                }}
                people
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 3 -->
      <div class="mb-4">
        <div class="row g-2">
          <div class="col-12">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 fs-9 fw-medium">
                Total Labour Force
              </span>
              <span class="text-tertiary-700 fs-6 fw-semibold">
                {{
                  numberThousandSeparator(
                    Math.round(
                      Number(
                        injectedPeople?.get()?.country_specific.employment
                          .labour_force,
                      ),
                    ),
                  )
                }}
                people
              </span>
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 fs-9 fw-medium">
                Unemployment Rate
              </span>
              <span class="text-tertiary-700 fs-6 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.employment
                      .unemployment_rate_pct,
                  ).toFixed(2)
                }}%
              </span>
              <span class="text-neutral-700 fs-9 fw-medium">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.employment
                      .unemployment_rate_diff_pct,
                  ) > 0
                    ? "Increase"
                    : "Decrease"
                }}
                <span
                  :class="
                    Number(
                      injectedPeople?.get()?.country_specific.employment
                        .unemployment_rate_diff_pct,
                    ) > 0
                      ? 'text-error-300'
                      : 'text-success-400'
                  "
                >
                  {{
                    Number(
                      injectedPeople?.get()?.country_specific.employment
                        .unemployment_rate_diff_pct,
                    ).toFixed(2)
                  }}%
                </span>
                compared to the previous year ({{
                  Number(
                    injectedPeople?.get()?.country_specific.employment
                      .unemployment_rate_prev_year_pct,
                  ).toFixed(2)
                }}%)
              </span>
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 fs-9 fw-medium">
                Underemployment Rate
              </span>
              <span class="text-tertiary-700 fs-6 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.employment
                      .underemployment_rate_pct,
                  ).toFixed(2)
                }}%
              </span>
              <span class="text-neutral-700 fs-9 fw-medium">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.employment
                      .underemployment_rate_diff_pct,
                  ) > 0
                    ? "Increase"
                    : "Decrease"
                }}
                <span
                  :class="
                    Number(
                      injectedPeople?.get()?.country_specific.employment
                        .underemployment_rate_diff_pct,
                    ) > 0
                      ? 'text-error-300'
                      : 'text-success-400'
                  "
                >
                  {{
                    Number(
                      injectedPeople?.get()?.country_specific.employment
                        .underemployment_rate_diff_pct,
                    ).toFixed(2)
                  }}%
                </span>
                compared to the previous year ({{
                  Number(
                    injectedPeople?.get()?.country_specific.employment
                      .underemployment_rate_prev_year_pct,
                  ).toFixed(2)
                }}%)
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 4 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-orange-primary-darker pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Employment, Underemployment, and Unemployment Trends in Vietnam (2024)
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the trendline of employment, underemployment and unemployment
          rate over the years
        </p>
      </div>

      <!-- EMPLOYMENT CHART -->
      <div class="mb-2">
        <highchart :options="employmentChartComp" />
      </div>

      <!-- SECTION 5 -->
      <div class="mb-3">
        <div class="col-12 position-relative bg-warning-500 p-2 pr-1 rounded-3">
          <div
            class="d-flex flex-row align-items-center justify-content-between"
          >
            <div class="pl-3">
              <p class="fw-semibold fs-6 text-white">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.education
                      .education_literate_pct,
                  ).toFixed(2)
                }}% of community
              </p>
              <p class="fw-regular fs-9 text-white">
                having good literature level
              </p>
            </div>
            <div
              class="rounded-circle bg-white z-1"
              style="box-shadow: 3px 3px 0px 0px #00000040"
            >
              <NbsIconDataAnalyzerPeopleCircleCommunity
                filled
                style="width: 60px; height: 60px"
              />
            </div>
            <img
              src="@/assets/images/data-analyzer/people-background-community.png"
              alt="people background"
              height="100%"
              class="position-absolute end-0 z-0 rounded-end-3"
            />
          </div>
        </div>
      </div>

      <!-- SECTION 6 -->
      <div class="mb-4">
        <div class="col-12">
          <div
            class="d-flex flex-column border border-1 border-warning-400 rounded-3 p-3 gap-3 h-100"
          >
            <span class="text-neutral-700 fs-9 fw-medium">
              Number of Educators (Teachers):
            </span>
            <div
              class="d-flex flex-row justify-content-between align-items-center"
            >
              <div class="d-flex flex-row align-items-center gap-2">
                <NbsIconDataAnalyzerPeopleVietKindergarten
                  filled
                  style="width: 27px; height: 27px"
                />
                <span class="text-tertiary-800 fs-9 fw-semibold">
                  Kindergarten
                </span>
              </div>
              <span class="text-tertiary-800 fs-7 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.education
                      .teacher_kindergarten,
                  )
                }}
              </span>
            </div>
            <div
              class="d-flex flex-row justify-content-between align-items-center"
            >
              <div class="d-flex flex-row align-items-center gap-2">
                <NbsIconDataAnalyzerPeopleVietVocational
                  filled
                  style="width: 27px; height: 27px"
                />
                <span class="text-tertiary-800 fs-9 fw-semibold">
                  Vocational
                </span>
              </div>
              <span class="text-tertiary-800 fs-7 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.education
                      .teacher_vocational,
                  )
                }}
              </span>
            </div>
            <div
              class="d-flex flex-row justify-content-between align-items-center"
            >
              <div class="d-flex flex-row align-items-center gap-2">
                <NbsIconDataAnalyzerPeopleVietGeneral
                  filled
                  style="width: 27px; height: 27px"
                />
                <span class="text-tertiary-800 fs-9 fw-semibold">
                  General School (grade 1-12)
                </span>
              </div>
              <span class="text-tertiary-800 fs-7 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.education
                      .teacher_general,
                  )
                }}
              </span>
            </div>
            <div
              class="d-flex flex-row justify-content-between align-items-center"
            >
              <div class="d-flex flex-row align-items-center gap-2">
                <NbsIconDataAnalyzerPeopleVietUniversity
                  filled
                  style="width: 27px; height: 27px"
                />
                <span class="text-tertiary-800 fs-9 fw-semibold">
                  University
                </span>
              </div>
              <span class="text-tertiary-800 fs-7 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.education
                      .teacher_universities,
                  )
                }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 8 -->
      <div class="mb-4">
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mb-3"
        >
          <p class="fs-9 fw-semibold text-black mb-1">
            Top 3 Commodities on
            {{ injectedPeople?.get()?.country_specific.location.province }}
          </p>
        </div>
      </div>

      <!-- SECTION 9 -->
      <div class="mb-4">
        <div class="d-flex flex-column gap-3">
          <div
            v-for="(item, index) in injectedPeople?.get()?.country_specific
              .economy.top_3_commodities"
            :key="`highlight-people-viet-top-3-comm-${index}`"
            class="d-flex flex-row gap-3 align-items-center"
          >
            <img
              :src="
                commodityMappingArr.find((itemArr) => itemArr.key === item.code)
                  ?.url
              "
              :alt="`${item.code}`"
              width="45px"
            />
            <div class="d-flex flex-column gap-1">
              <span class="text-neutral-900 fw-semibold fs-7">
                {{ item.category }}
              </span>
              <span class="text-neutral-900 fw-medium fs-9">
                {{ numberThousandSeparator(item.value) }} {{ item.unit }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 10 -->
      <div class="mb-4">
        <div class="col-12">
          <div
            class="border border-1 border-social-cyan rounded-3 p-2 px-3 gap-1 h-100 d-flex flex-column"
          >
            <div class="row">
              <div class="col-6">
                <div class="d-flex flex-row align-items-center gap-2 w-100">
                  <NbsIconDataAnalyzerPeopleIncome
                    filled
                    style="width: 35px; height: 35px"
                  />
                  <div class="">
                    <p class="fs-medium fs-9 text-neutral-800">
                      Average Income
                    </p>
                    <p class="fw-semibold fs-7 text-social-green">
                      VND
                      {{
                        numberThousandSeparator(
                          Number(
                            injectedPeople?.get()?.country_specific.economy
                              .monthly_income_per_capita,
                          ).toFixed(0),
                        )
                      }}
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-6">
                <div class="d-flex flex-row align-items-center gap-2 w-100">
                  <NbsIconDataAnalyzerPeopleGdp
                    filled
                    style="width: 35px; height: 35px"
                  />
                  <div class="">
                    <p class="fs-medium fs-9 text-neutral-800">GDP / Capita</p>
                    <p class="fw-semibold fs-7 text-social-green">
                      VND
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific.economy
                            .gdp_per_capita,
                        )
                      }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <hr class="my-2" />
            <div class="row">
              <div class="col-12">
                <div class="d-flex flex-row gap-2 align-items-center">
                  <NbsIconDataAnalyzerPeopleEconomicSticker
                    filled
                    style="width: 60px; height: 60px"
                  />
                  <div class="">
                    <p class="fs-medium fs-9 text-neutral-800">
                      GDP Growth Rate:
                    </p>
                    <p class="fw-semibold fs-6 text-social-green">
                      {{
                        Number(
                          injectedPeople?.get()?.country_specific.economy
                            .gdp_growth,
                        ).toFixed(2)
                      }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 7 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Top 5 Industries on GDP Contribution Chart
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing percentage of commodity
        </p>
      </div>

      <!-- INDUSTY CHART -->
      <div class="mb-4">
        <div class="row">
          <div class="col-5">
            <highchart :options="industryOptionsComp" />
          </div>
          <div class="col-7">
            <div
              class="rounded-3 border border-1 border-social-cyan p-2 d-flex flex-column gap-2"
            >
              <div
                v-for="(item, index) in injectedPeople?.get()?.country_specific
                  .economy.gdp_industries"
                :key="`industry-list-legend-${item.category}`"
                class="d-flex flex-row align-items-center gap-1"
              >
                <div
                  class="rounded-1"
                  :style="{
                    height: '12px',
                    width: '12px',
                    'aspect-ratio': 1 / 1,
                    'background-color': industryColorArr[index],
                  }"
                ></div>
                <span
                  class="text-neutral-600 fw-medium fs-10 text-ellipsis-1-line"
                >
                  {{ item.category }}
                </span>
              </div>
            </div>
            <!-- <div
              class="d-flex flex-row align-items-center text-green-primary mt-2 pointer gap-1"
            >
              <span
                class="fs-10 fw-bold border-1 border-bottom border-green-primary"
              >
                See All 52 Contributing Industries
              </span>
              <Icon
                name="cuida:open-in-new-tab-outline"
                class=""
                filled
                style="height: 15px; width: 15px"
              />
            </div> -->
          </div>
        </div>
      </div>

      <!-- SECTION 8 -->
      <div class="mb-4">
        <div class="border border-1 border-social-cyan rounded-3 p-3">
          <div class="row g-2">
            <div class="col-5">
              <div class="d-flex flex-column justify-content-between gap-2">
                <p class="text-neutral-1000 fw-semibold fs-8">
                  Insurance Program
                </p>
                <div class="py-3 rounded-3 bg-neutral-200">
                  <div class="d-flex flex-row justify-content-center">
                    <img
                      src="@/assets/images/data-analyzer/people-insurance.png"
                      alt="people insurance"
                      height="48px"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="col-7">
              <p
                class="text-neutral-800 fw-medium fs-9 lh-150 text-justify"
                style="text-align: justify"
              >
                Regarding social insurance participation In
                {{
                  injectedPeople?.get()?.country_specific.economy.latest_year
                }},
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.economy
                      .social_insurance_pct,
                  ).toFixed(2)
                }}% of the population was covered by social insurance,
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.economy
                      .health_insurance_pct,
                  ).toFixed(2)
                }}% had health insurance and
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.economy
                      .unemployment_insurance_pct,
                  ).toFixed(2)
                }}% were engaged in unemployment insurance.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 9 -->
      <div class="mb-3">
        <div class="row g-2">
          <div class="col-12 mt-0">
            <div
              class="d-flex flex-row border border-2 border-social-denim-blue rounded-3 p-3 py-2 h-100 justify-content-between align-items-center"
            >
              <div>
                <p class="text-social-royal-blue fs-1 fw-semibold lh-120">
                  {{
                    numberThousandSeparator(
                      injectedPeople?.get()?.country_specific.health
                        .health_facilities_total,
                    )
                  }}
                </p>
                <p class="text-neutral-700 fs-5 fw-medium">Health Facilities</p>
                <p class="text-neutral-700 fs-9 fw-medium">
                  Hospitals, Clinics, Dentist, and Pharmacies
                </p>
              </div>
              <img
                src="@/assets/images/data-analyzer/people-hospital.png"
                alt="people hospital"
                height="110px"
              />
            </div>
          </div>
          <div class="col-12">
            <div
              class="d-flex flex-row justify-content-between border border-2 border-social-denim-blue rounded-3 h-100 align-items-center"
            >
              <div class="py-2 pl-3 pr-1">
                <p class="text-social-royal-blue fs-6 fw-semibold">
                  {{
                    numberThousandSeparator(
                      injectedPeople
                        ?.get()
                        ?.country_specific.health.medical_staff.reduce(
                          (a, b) => a + b.value,
                          0,
                        ),
                    )
                  }}
                </p>
                <p class="text-neutral-700 fs-8 fw-medium">Medical Workers</p>
              </div>
              <img
                src="@/assets/images/data-analyzer/people-nurse.png"
                alt="people nurse"
                height="80px"
              />
            </div>
          </div>
          <div class="col-12">
            <div class="row g-2">
              <div class="col-6">
                <div
                  class="d-flex flex-column align-items-center border border-2 border-social-denim-blue rounded-3 p-3 gap-2"
                >
                  <div class="mb-3">
                    <img
                      src="@/assets/images/data-analyzer/people-hiv.png"
                      alt="people hiv"
                      height="100px"
                    />
                  </div>
                  <p class="text-social-royal-blue fs-6 fw-semibold">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific.health
                          .aids_deaths_5_years_avg,
                      )
                    }}
                    People/year
                  </p>
                  <p class="text-neutral-700 fs-8 fw-medium">
                    Infected and died by HIV / AIDS from 2019 – 2023
                  </p>
                </div>
              </div>
              <div class="col-6">
                <div
                  class="d-flex flex-column align-items-center border border-2 border-social-denim-blue rounded-3 p-3 gap-2 h-100"
                >
                  <div class="mb-3">
                    <img
                      src="@/assets/images/data-analyzer/people-vaccine.png"
                      alt="people hiv"
                      height="100px"
                    />
                  </div>
                  <p class="text-social-royal-blue fs-7 fw-semibold">
                    <span class="fs-6">
                      {{
                        Number(
                          injectedPeople?.get()?.country_specific.health
                            .children_vaccination_latest_value,
                        ).toFixed(2)
                      }}
                      %</span
                    ><br />
                    of infant have been vaccinated
                  </p>
                  <p class="text-neutral-700 fs-8 fw-medium">
                    {{
                      Number(
                        injectedPeople?.get()?.country_specific.health
                          .children_vaccination_diff,
                      ) > 0
                        ? "Increase"
                        : "Decrease"
                    }}
                    <span
                      :class="
                        Number(
                          injectedPeople?.get()?.country_specific.health
                            .children_vaccination_diff,
                        ) > 0
                          ? 'text-success-400'
                          : 'text-error-300'
                      "
                    >
                      {{
                        Math.abs(
                          Number(
                            injectedPeople?.get()?.country_specific.health
                              .children_vaccination_diff,
                          ),
                        ).toFixed(2)
                      }}%
                    </span>
                    from last year
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-4">
        <div class="d-flex flex-column">
          <div>
            <img
              src="@/assets/images/data-analyzer/people-house-background.png"
              alt="people house background"
              width="100%"
            />
          </div>
          <div class="p-3 bg-tertiary-500 rounded-bottom-3 shadow">
            <div class="row bg-white g-0 rounded-3">
              <div
                v-for="(item, index) in injectedPeople
                  ?.get()
                  ?.country_specific.hhs.house_structures.slice(0, 4)"
                :key="`highlight-people-viet-housing-${index}`"
                class="col-6"
              >
                <div
                  class="d-flex flex-column gap-0 justify-content-center align-items-center py-2 border-end border-bottom"
                >
                  <span class="text-tertiary-600 fw-semibold fs-6">
                    {{ Number(item.value).toFixed(2) }}%
                  </span>
                  <span class="text-neutral-800 fw-medium fs-9">
                    {{ item.category }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 13 -->
      <div class="">
        <img
          src="@/assets/images/data-analyzer/people-background-sewage.png"
          alt="people background sewage"
          width="100%"
        />
        <div class="bg-secondary-600 p-3 pb-4 text-white">
          <div class="text-center py-2">
            <p class="fw-semibold fs-8 mb-2">Toilet and Waste</p>
          </div>
          <div class="row g-2">
            <div class="col-6">
              <div
                class="d-flex flex-row bg-white rounded-3 p-2 py-3 h-100 align-items-center gap-1"
              >
                <div class="d-flex flex-column gap-1">
                  <span class="text-secondary-500 fw-semibold fs-7">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific.hhs
                          .solid_waste_collected_national_criteria,
                      )
                    }}
                    ton
                  </span>
                  <span class="text-neutral-800 fw-medium fs-9">
                    of solid waste are treated in accordance in
                    {{
                      injectedPeople?.get()?.country_specific.hhs
                        .solid_waste_latest_year
                    }}
                  </span>
                </div>
                <img
                  src="@/assets/images/data-analyzer/people-solid-waste.png"
                  alt="people toilet"
                  height="50px"
                />
              </div>
            </div>
            <div class="col-6">
              <div
                class="d-flex flex-row bg-white rounded-3 p-2 py-3 h-100 align-items-center gap-1"
              >
                <div class="d-flex flex-column gap-1">
                  <span class="text-secondary-500 fw-semibold fs-7">
                    {{
                      Number(
                        injectedPeople?.get()?.country_specific.hhs
                          .toilet_usage_pct,
                      ).toFixed(2)
                    }}%
                  </span>
                  <span class="text-neutral-800 fw-medium fs-9">
                    of population Used toilets on a daily basis
                  </span>
                </div>
                <img
                  src="@/assets/images/data-analyzer/people-toilet.png"
                  alt="people toilet"
                  height="50px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!--  -->
    </div>
  </section>
</template>
