<script lang="ts">
import {
  peopleProvider,
  siteInformationProvider,
  TSiteInformationProvider,
  type TPeopleProvider,
} from "~/components/map/provider";
import type { PeopleVietDto } from "~/components/map/data-analyzer/3-current-condition/people";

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
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
  },
  setup() {
    const injectedPeople =
      inject<TPeopleProvider<PeopleVietDto>>(peopleProvider);
    const injectedSiteInformation = inject<TSiteInformationProvider>(
      siteInformationProvider,
    );

    const industryColorArr = [
      "#129285",
      "#2CAC9F",
      "#45C5B8",
      "#73D4CA",
      "#A2E2DC",
      "#DAEDE9",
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

    return {
      injectedPeople,
      injectedSiteInformation,
      industryColorArr,
      commodityMappingArr,
    };
  },
  computed: {
    industryOptionsComp() {
      const total = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.gdp_industries?.reduce(
          (a, b) => a + Number(b.value),
          0,
        );

      // @ts-ignore Outdated Type
      const temp = {
        chart: {
          type: "pie",
          custom: {},
          margin: [0, 0, 0, 0],
          height: "250",
          backgroundColor: "transparent",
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
            return (
              "<b>" +
              this.point.name +
              "</b><br/>Value: " +
              numberThousandSeparator(this.y) +
              ` (${(Number(this.y) / Number(total)) * 100}%)`
            );
          },
        },
        colors: this.industryColorArr,
        series: [
          {
            // name: "Registrations",
            colorByPoint: true,
            innerSize: "75%",
            size: "100%",
            data: this.injectedPeople
              ?.get()
              ?.country_specific?.economy?.gdp_industries?.map(
                (item, index) => ({
                  name: item.category,
                  y: item.value,
                  // color: this.industryColorArr[index],
                }),
              ),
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
    //
    //
    employmentChartComp() {
      const underemployment = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.trend_chart?.map(
          (item) => item.underemployment,
        );
      const unemployment = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.trend_chart?.map(
          (item) => item.unemployment,
        );
      const employment = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.trend_chart?.map(
          (item) => item.employment,
        );
      const year = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.trend_chart?.map((item) => item.year);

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
        },

        tooltip: {
          shared: true,
          valueSuffix: "%",
        },

        plotOptions: {
          series: {
            pointStart: year?.[0],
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

    commodityString() {
      let str = "";

      const comm =
        this.injectedPeople?.get()?.country_specific?.economy
          ?.top_3_commodities;

      comm?.forEach((item, index) => {
        let temp = "";

        if (comm.length > 1) temp = temp + ", ";

        if (comm.length > 1 && index === comm.length - 1) temp = temp + "and ";

        temp =
          temp +
          `${item.category} ${numberThousandSeparator(item.value)}${item.unit ? ` ${item.unit}` : ""}`;

        str = str + temp;
      });

      return str;
    },
  },
});
</script>

<template>
  <div
    id="currentConditionDetailPeople"
    class="text-green-darker"
    :class="isModal ? 'bg-neutral-100 pt-5' : ''"
  >
    <!-- SECTION 1 -->
    <!-- <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div :class="isModal ? 'mb-5' : 'd-none'">
        <p class="fw-semibold text-black text-center fs-3 lh-125">People</p>
        <hr class="border-2 my-2 mx-auto max-w-4xs w-100 opacity-100" />
      </div>
    </section> -->

    <!-- SECTION 2 -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div class="d-flex flex-column gap-4">
        <div class="d-flex flex-row align-items-center gap-2">
          <span class="fw-semibold fs-6 text-neutral-1000">
            Social (Demography)
          </span>
          <Icon
            name="mdi:warning-circle-outline"
            filled
            style="height: 23px; width: 23px"
          />
        </div>
        <p class="fw-medium fs-7 lh-150">
          The selected area is located in
          <!--  -->
          {{ injectedPeople?.get()?.country_specific?.location?.province }}
          <!--  -->
          of
          <!--  -->
          {{ injectedPeople?.get()?.country_specific?.location?.district }}
          <!--  -->
          Region. This province has
          <!--  -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.demography
                ?.population_total,
            )
          }}
          <!--  -->
          with
          <!--  -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.demography
                ?.population_male,
            )
          }}
          <!--  -->
          male, and
          <!--  -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.demography
                ?.population_female,
            )
          }}
          <!--  -->
          female that could be impacted by the project. Population density in
          <!--  -->
          {{ injectedPeople?.get()?.country_specific?.location?.province }}
          <!--  -->
          is
          <!--  -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.demography
                ?.population_density,
            )
          }}
          <!--  -->
          people/sq km in density with
          <!--  -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.demography
                ?.population_growth_pct,
            ).toFixed(2)
          }}
          <!--  -->
          %/year of population growth.
        </p>
        <p class="fw-medium fs-7 lh-150">
          In
          <!--  -->
          {{ injectedPeople?.get()?.country_specific?.demography?.latest_year }}
          <!--  -->
          , the
          <!--  -->
          {{ injectedPeople?.get()?.country_specific?.location?.province }}
          <!--  -->
          experienced
          <!--  -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.demography
                ?.immigration_rate_pct,
            ).toFixed(2)
          }}
          <!--  -->
          % immigration,
          <!--  -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.demography
                ?.emigration_rate_pct,
            ).toFixed(2)
          }}
          <!--  -->
          % emigration, and
          <!--  -->
          {{
            (
              Number(
                injectedPeople?.get()?.country_specific?.demography
                  ?.immigration_rate_pct,
              ) -
              Number(
                injectedPeople?.get()?.country_specific?.demography
                  ?.emigration_rate_pct,
              )
            ).toFixed(2)
          }}
          <!--  -->
          % net-migration.
        </p>
        <!--  -->
        <div class="row g-2">
          <div class="col-4">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <NbsIconDataAnalyzerPeopleTotalPopulation
                filled
                style="width: 40px; height: 40px"
              />
              <span class="text-neutral-800 fs-7 fw-medium"
                >Total Population</span
              >
              <span class="text-tertiary-600 fs-5 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.demography
                      ?.population_total,
                  )
                }}
                <br />
                People</span
              >
            </div>
          </div>
          <div class="col-4">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <NbsIconDataAnalyzerPeoplePopulationDensity
                filled
                style="width: 40px; height: 40px"
              />
              <span class="text-neutral-800 fs-7 fw-medium"
                >Population Density</span
              >
              <span class="text-tertiary-600 fs-5 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.demography
                      ?.population_density,
                  )
                }}
                <br />
                people/km2</span
              >
            </div>
          </div>
          <div class="col-4">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <NbsIconDataAnalyzerPeoplePopulationGrowth
                filled
                style="width: 40px; height: 40px"
              />
              <span class="text-neutral-800 fs-7 fw-medium"
                >Population Growth</span
              >
              <span class="text-tertiary-600 fs-5 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.demography
                      ?.population_growth_pct,
                  ).toFixed(2)
                }}
                % <br />/year</span
              >
            </div>
          </div>
          <div class="col-4">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <Icon
                name="iconoir:arrow-up-right"
                class="text-tertiary-600"
                filled
                style="height: 40px; width: 40px"
              />
              <span class="text-neutral-800 fs-7 fw-medium">
                Number of Immigrants
              </span>
              <span class="text-tertiary-600 fs-5 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.demography
                      ?.immigration_value,
                  )
                }}
                People</span
              >
            </div>
          </div>
          <div class="col-4">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <Icon
                name="iconoir:arrow-down-right"
                class="text-tertiary-600"
                filled
                style="height: 40px; width: 40px"
              />
              <span class="text-neutral-800 fs-7 fw-medium">
                Number of Emmigrants
              </span>
              <span class="text-tertiary-600 fs-5 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.demography
                      ?.emigration_value,
                  )
                }}
                People
              </span>
            </div>
          </div>
          <div class="col-4">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <Icon
                name="iconoir:arrow-right"
                class="text-tertiary-600"
                filled
                style="height: 40px; width: 40px"
              />
              <span class="text-neutral-800 fs-7 fw-medium">Net-Migration</span>
              <span class="text-tertiary-600 fs-5 fw-semibold">
                {{
                  numberThousandSeparator(
                    Number(
                      injectedPeople?.get()?.country_specific?.demography
                        ?.immigration_value,
                    ) -
                      Number(
                        injectedPeople?.get()?.country_specific?.demography
                          ?.emigration_value,
                      ),
                  )
                }}
                People
              </span>
            </div>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-orange-primary-darker pl-2 mb-3"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Vietnam Sex Proportion: Male vs Female Population (by Percentage)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing the full picture of sex proportion (Male/Female) in the
            jurisdiction
          </p>
        </div>
        <!--  -->
        <div class="">
          <div class="d-flex flex-column gap-3">
            <div class="w-100 d-flex flex-row justify-content-between px-3">
              <div class="position-relative" style="filter: brightness(70%)">
                <div
                  class="position-absolute w-100 top-0"
                  style="filter: brightness(100%); overflow: hidden"
                  :style="{
                    height: `${
                      Number(
                        injectedPeople?.get()?.country_specific?.demography
                          ?.population_male_pct,
                      ) * 100
                    }%`,
                  }"
                >
                  <img
                    src="@/assets/images/data-analyzer/people-viet-male.png"
                    alt="people viet man"
                    height="160px"
                    class="z-1"
                  />
                </div>
                <img
                  src="@/assets/images/data-analyzer/people-viet-male.png"
                  alt="people viet man"
                  height="160px"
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
                        injectedPeople?.get()?.country_specific?.demography
                          ?.population_female_pct,
                      ) * 100
                    }%`,
                  }"
                >
                  <img
                    src="@/assets/images/data-analyzer/people-viet-female.png"
                    alt="people viet woman"
                    height="160px"
                  />
                </div>
                <img
                  src="@/assets/images/data-analyzer/people-viet-female.png"
                  alt="people viet woman"
                  height="160px"
                />
              </div>
            </div>
            <div class="w-100 d-flex flex-row" style="height: 16px">
              <div
                class="bg-social-dark-brown"
                :style="{
                  width: `${
                    Number(
                      injectedPeople?.get()?.country_specific?.demography
                        ?.population_male_pct,
                    ) * 100
                  }%`,
                }"
              ></div>
              <div
                class="bg-social-orange"
                :style="{
                  width: `${
                    Number(
                      injectedPeople?.get()?.country_specific?.demography
                        ?.population_female_pct,
                    ) * 100
                  }%`,
                }"
              ></div>
            </div>
            <div class="w-100 d-flex flex-row justify-content-between">
              <div class="d-flex flex-column">
                <p class="fw-semibold fs-7 text-black">
                  {{
                    (
                      Number(
                        injectedPeople?.get()?.country_specific?.demography
                          ?.population_male_pct,
                      ) * 100
                    ).toFixed(2)
                  }}% Male
                </p>
                <p class="fw-light fs-8 text-black">
                  {{
                    numberThousandSeparator(
                      injectedPeople?.get()?.country_specific?.demography
                        ?.population_male,
                    )
                  }}
                  people
                </p>
              </div>
              <div class="d-flex flex-column text-end">
                <p class="fw-semibold fs-7 text-black">
                  {{
                    (
                      Number(
                        injectedPeople?.get()?.country_specific?.demography
                          ?.population_female_pct,
                      ) * 100
                    ).toFixed(2)
                  }}% Female
                </p>
                <p class="fw-light fs-8 text-black">
                  {{
                    numberThousandSeparator(
                      injectedPeople?.get()?.country_specific?.demography
                        ?.population_female,
                    )
                  }}
                  people
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3 -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div class="d-flex flex-column gap-4">
        <!--  -->
        <div class="d-flex flex-row align-items-center gap-2">
          <span class="fw-semibold fs-6 text-neutral-1000"> Employment </span>
          <Icon
            name="mdi:warning-circle-outline"
            filled
            style="height: 23px; width: 23px"
          />
        </div>
        <!--  -->
        <p class="text-neutral-800 fw-medium fs-7">
          The labor force aged 15 and over was
          <!--  -->
          {{
            numberThousandSeparator(
              Math.round(
                Number(
                  injectedPeople?.get()?.country_specific?.employment
                    ?.labour_force,
                ),
              ),
            )
          }}
          <!--  -->
          people and the employed labor force in the economic sectors was
          <!--  -->
          {{
            numberThousandSeparator(
              Math.round(
                Number(
                  injectedPeople?.get()?.country_specific?.employment
                    ?.employment_value,
                ),
              ),
            )
          }}
          <!--  -->
          people. The unemployment rate of Viet Nam's labor force in
          <!--  -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.employment?.latest_year,
            )
          }}
          <!--  -->
          was
          <!--  -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.employment
                ?.unemployment_rate_pct,
            ).toFixed(2)
          }}
          <!--  -->
          %, a
          <!--  -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.employment
                ?.unemployment_rate_diff_pct,
            ) > 0
              ? "raise"
              : "drop"
          }}
          <!--  -->
          of
          <!--  -->
          {{
            Math.abs(
              Number(
                injectedPeople?.get()?.country_specific?.employment
                  ?.unemployment_rate_diff_pct,
              ),
            ).toFixed(2)
          }}
          <!--  -->
          percentage points compared to the previous year. The underemployment
          rate of the labor force was
          <!--  -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.employment
                ?.underemployment_rate_pct,
            ).toFixed(2)
          }}
          <!--  -->
          %, a
          <!--  -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.employment
                ?.unemployment_rate_diff_pct,
            ) > 0
              ? "raise"
              : "drop"
          }}
          <!--  -->
          of
          <!--  -->
          {{
            Math.abs(
              Number(
                injectedPeople?.get()?.country_specific?.employment
                  ?.underemployment_rate_diff_pct,
              ),
            ).toFixed(2)
          }}
          <!--  -->
          percentage points compared to the previous year.
        </p>
        <!--  -->
        <div class="row g-2">
          <div class="col-4">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 fs-6 fw-medium">
                Total Labour Force
              </span>
              <span class="text-tertiary-700 fs-5 fw-semibold">
                {{
                  numberThousandSeparator(
                    Math.round(
                      Number(
                        injectedPeople?.get()?.country_specific?.employment
                          ?.labour_force,
                      ),
                    ),
                  )
                }}
                people
              </span>
            </div>
          </div>
          <div class="col-4">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <p class="text-neutral-700 fs-6 fw-medium mb-2">
                Unemployment Rate
              </p>
              <span class="text-tertiary-700 fs-5 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.unemployment_rate_pct,
                  ).toFixed(2)
                }}%
              </span>
              <span class="text-neutral-700 fs-7 fw-medium">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.unemployment_rate_diff_pct,
                  ) > 0
                    ? "Increase"
                    : "Decrease"
                }}
                <span
                  :class="
                    Number(
                      injectedPeople?.get()?.country_specific?.employment
                        ?.unemployment_rate_diff_pct,
                    ) > 0
                      ? 'text-error-300'
                      : 'text-success-400'
                  "
                >
                  {{
                    Number(
                      injectedPeople?.get()?.country_specific?.employment
                        ?.unemployment_rate_diff_pct,
                    ).toFixed(2)
                  }}%
                </span>
                compared to the previous year ({{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.unemployment_rate_prev_year_pct,
                  ).toFixed(2)
                }}%)
              </span>
            </div>
          </div>
          <div class="col-4">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 fs-6 fw-medium">
                Underemployment Rate
              </span>
              <span class="text-tertiary-700 fs-5 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.underemployment_rate_pct,
                  ).toFixed(2)
                }}%
              </span>
              <span class="text-neutral-700 fs-7 fw-medium">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.underemployment_rate_diff_pct,
                  ) > 0
                    ? "Increase"
                    : "Decrease"
                }}
                <span
                  :class="
                    Number(
                      injectedPeople?.get()?.country_specific?.employment
                        ?.underemployment_rate_diff_pct,
                    ) > 0
                      ? 'text-error-300'
                      : 'text-success-400'
                  "
                >
                  {{
                    Number(
                      injectedPeople?.get()?.country_specific?.employment
                        ?.underemployment_rate_diff_pct,
                    ).toFixed(2)
                  }}%
                </span>
                compared to the previous year ({{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.underemployment_rate_prev_year_pct,
                  ).toFixed(2)
                }}%)
              </span>
            </div>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-orange-primary-darker pl-2 mb-3"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Vietnam Employment, Underemployment, and Unemployment Trends (2024)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing the trendline of employment, underemployment and
            unemployment rate over the years
          </p>
        </div>
        <!--  -->

        <!-- EMPLOYMENT CHART -->
        <div class="mb-2">
          <highchart :options="employmentChartComp" />
        </div>
        <!--  -->
      </div>
    </section>

    <!-- SECTION 4 -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div class="d-flex flex-row align-items-center gap-2 mb-4">
        <span class="fw-semibold fs-6 text-neutral-1000"> Education </span>
        <Icon
          name="mdi:warning-circle-outline"
          filled
          style="height: 23px; width: 23px"
        />
      </div>
      <!--  -->
      <div class="row mb-3">
        <div class="col-5">
          <div class="d-flex flex-column gap-3">
            <p
              class="text-neutral-800 fw-medium fs-8 lh-150"
              style="text-align: justify"
            >
              Within the nearest province of [name of province],
              <!-- [x] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.education
                    ?.education_literate_pct,
                ).toFixed(2)
              }}
              % of people 15 years of age and above are literate; specifically
              <!-- [x] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.education
                    ?.education_literate_male_pct,
                ).toFixed(2)
              }}
              % of males and
              <!-- [x] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.education
                    ?.education_literate_female_pct,
                ).toFixed(2)
              }}
              % of females.
            </p>
            <div>
              <p
                class="text-neutral-800 fw-medium fs-8 lh-150"
                style="text-align: justify"
              >
                Besides, the province own teaching teachers distributed. The
                details as follows:
              </p>
              <ul>
                <li>
                  <p
                    class="text-neutral-800 fw-medium fs-8 lh-150"
                    style="text-align: justify"
                  >
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.education
                          ?.teacher_kindergarten,
                      )
                    }}
                    teachers in kindergarten,
                  </p>
                </li>
                <li>
                  <p
                    class="text-neutral-800 fw-medium fs-8 lh-150"
                    style="text-align: justify"
                  >
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.education
                          ?.teacher_general,
                      )
                    }}
                    teachers of general education,
                  </p>
                </li>
                <li>
                  <p
                    class="text-neutral-800 fw-medium fs-8 lh-150"
                    style="text-align: justify"
                  >
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.education
                          ?.teacher_vocational,
                      )
                    }}
                    teachers in vocational school, and
                  </p>
                </li>
                <li>
                  <p
                    class="text-neutral-800 fw-medium fs-8 lh-150"
                    style="text-align: justify"
                  >
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.education
                          ?.teacher_universities,
                      )
                    }}
                    teachers in universities.
                  </p>
                </li>
              </ul>
            </div>

            <div>
              <p
                class="text-neutral-800 fw-medium fs-8 lh-150"
                style="text-align: justify"
              >
                The province also provide data on individuals accessing
                education as follows:
              </p>
              <ul>
                <li>
                  <p
                    class="text-neutral-800 fw-medium fs-8 lh-150"
                    style="text-align: justify"
                  >
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.education
                          ?.student_kindergarten,
                      )
                    }}
                    children in kindergarten,
                  </p>
                </li>
                <li>
                  <p
                    class="text-neutral-800 fw-medium fs-8 lh-150"
                    style="text-align: justify"
                  >
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.education
                          ?.student_general,
                      )
                    }}
                    pupils in general school (Grad 1-12),
                  </p>
                </li>
                <li>
                  <p
                    class="text-neutral-800 fw-medium fs-8 lh-150"
                    style="text-align: justify"
                  >
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.education
                          ?.student_vocational,
                      )
                    }}
                    students in universities, and
                  </p>
                </li>
                <li>
                  <p
                    class="text-neutral-800 fw-medium fs-8 lh-150"
                    style="text-align: justify"
                  >
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.education
                          ?.student_universities,
                      )
                    }}
                    students in vocational school.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="col-7">
          <div class="d-flex flex-column gap-3 h-100">
            <div class="col-12">
              <div
                class="col-12 position-relative bg-warning-500 p-3 pr-1 rounded-3"
              >
                <div
                  class="d-flex flex-row align-items-center justify-content-between"
                >
                  <div class="pl-3">
                    <p class="fw-semibold fs-6 text-white">
                      {{
                        Number(
                          injectedPeople?.get()?.country_specific?.education
                            .education_literate_pct,
                        ).toFixed(2)
                      }}% of community
                    </p>
                    <p class="fw-regular fs-7 text-white">
                      having good literature level
                    </p>
                  </div>
                  <div
                    class="rounded-circle bg-white z-1"
                    style="box-shadow: 3px 3px 0px 0px #00000040"
                  >
                    <NbsIconDataAnalyzerPeopleCircleCommunity
                      filled
                      style="width: 80px; height: 80px"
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
            <div class="col-12 position-relative rounded-3">
              <div class="col-12">
                <div
                  class="d-flex flex-column border border-1 border-warning-400 rounded-3 p-3 gap-3 h-100"
                >
                  <span class="text-neutral-700 fs-7 fw-medium">
                    Number of Educators (Teachers):
                  </span>
                  <div
                    class="d-flex flex-row justify-content-between align-items-center"
                  >
                    <div class="d-flex flex-row align-items-center gap-2">
                      <NbsIconDataAnalyzerPeopleVietKindergarten
                        filled
                        style="width: 36px; height: 36px"
                      />
                      <span class="text-tertiary-800 fs-7 fw-semibold">
                        Kindergarten
                      </span>
                    </div>
                    <span class="text-tertiary-800 fs-5 fw-semibold">
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific?.education
                            ?.teacher_kindergarten,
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
                        style="width: 36px; height: 36px"
                      />
                      <span class="text-tertiary-800 fs-7 fw-semibold">
                        Vocational
                      </span>
                    </div>
                    <span class="text-tertiary-800 fs-5 fw-semibold">
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific?.education
                            ?.teacher_vocational,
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
                        style="width: 36px; height: 36px"
                      />
                      <span class="text-tertiary-800 fs-7 fw-semibold">
                        General School (grade 1-12)
                      </span>
                    </div>
                    <span class="text-tertiary-800 fs-5 fw-semibold">
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific?.education
                            ?.teacher_general,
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
                        style="width: 36px; height: 36px"
                      />
                      <span class="text-tertiary-800 fs-7 fw-semibold">
                        University
                      </span>
                    </div>
                    <span class="text-tertiary-800 fs-5 fw-semibold">
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific?.education
                            ?.teacher_universities,
                        )
                      }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!--  -->
      <div
        class="rounded-3 border border-1 border-warning-400 bg-warning-50 p-3"
      >
        <div class="row g-2">
          <div class="col-5">
            <div class="d-flex flex-column justify-content-center h-100">
              <img
                src="@/assets/images/data-analyzer/people-diversity.png"
                alt="people diversity"
                class="w-100"
              />
            </div>
          </div>
          <div class="col-7">
            <p class="text-neutral-800 fs-8 fw-medium">
              Specifically, the province has accommodated woman and ethnic
              minority as teacher and access to education. The details as
              follows:
            </p>
            <ul>
              <li>
                <span class="text-neutral-800 fs-8 fw-medium">
                  <!-- [X] -->
                  {{
                    numberThousandSeparator(
                      injectedPeople?.get()?.country_specific?.education
                        ?.teacher_general_minority,
                    )
                  }}
                  ethnic minority direct teaching teachers of general education,
                </span>
              </li>
              <li>
                <span class="text-neutral-800 fs-8 fw-medium">
                  <!-- [X] -->
                  {{
                    numberThousandSeparator(
                      injectedPeople?.get()?.country_specific?.education
                        ?.teacher_general_woman,
                    )
                  }}
                  direct teaching woman teachers of general education
                </span>
              </li>
              <li>
                <span class="text-neutral-800 fs-8 fw-medium">
                  <!-- [X] -->
                  {{
                    numberThousandSeparator(
                      injectedPeople?.get()?.country_specific?.education
                        ?.student_general_minority,
                    )
                  }}
                  ethnic minority pupils of general education, and
                </span>
              </li>
              <li>
                <span class="text-neutral-800 fs-8 fw-medium">
                  <!-- [X] -->
                  {{
                    numberThousandSeparator(
                      injectedPeople?.get()?.country_specific?.education
                        ?.student_general_schoolgirl,
                    )
                  }}
                  schoolgirls of general education.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5 -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div class="d-flex flex-column gap-4">
        <div class="d-flex flex-row align-items-center gap-2">
          <span class="fw-semibold fs-6 text-neutral-1000"> Economy </span>
          <Icon
            name="mdi:warning-circle-outline"
            filled
            style="height: 23px; width: 23px"
          />
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mt-2 mb-3"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Top 3 Commodities on
            {{ injectedPeople?.get()?.country_specific?.location?.province }}
          </p>
        </div>
        <!--  -->
        <div class="row g-3">
          <div
            v-for="(item, index) in injectedPeople?.get()?.country_specific
              ?.economy?.top_3_commodities"
            :key="`detail-people-viet-top-3-comm-${index}`"
            class="col-4"
          >
            <div class="d-flex flex-row gap-3 align-items-start">
              <img
                :src="
                  commodityMappingArr.find(
                    (itemArr) => itemArr.key === item.code,
                  )?.url
                "
                :alt="`${item.code}`"
                width="60px"
              />
              <div class="d-flex flex-column gap-1">
                <span class="text-neutral-900 fw-semibold fs-5">
                  {{ item.category }}
                </span>
                <span class="text-neutral-900 fw-medium fs-7">
                  {{ numberThousandSeparator(item.value) }}
                  {{ numberThousandSeparator(item.unit) }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <!--  -->

        <div class="row g-2">
          <div class="col-8">
            <div
              class="text-neutral-800 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
            >
              <p>
                The Province of
                <!--  -->
                {{
                  injectedPeople?.get()?.country_specific?.location?.province
                }}
                gains revenue from various sources, with the top 3 main sectors
                gained from
                <!--  -->
                {{ commodityString }}.
              </p>
              <p>
                In
                <!-- [latest_year] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy?.latest_year
                }}
                , the GDP at current prices for the

                <!-- [name_of_province] -->
                {{
                  injectedPeople?.get()?.country_specific?.location?.province
                }}
                was
                <!-- [VND million] -->
                VND
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.gdp_per_capita,
                  )
                }}
                , with a GDP per capita of

                <!-- [VND million] -->
                VND
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.gdp_per_capita,
                  )
                }}
                . The monthly income per capita at current prices was about
                <!-- [VND] -->
                VND
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.monthly_income_per_capita,
                  )
                }}
                .
              </p>
              <p>
                Furthermore, economic indicators for
                <!-- [region] -->
                {{
                  injectedPeople?.get()?.country_specific?.location?.district
                }}
                reveal a Gini ratio of
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.gini_ratio_pct,
                  ).toFixed(3)
                }}
                in the
                <!-- [latest_year] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy?.latest_year
                }}
                , reflecting income inequality, while the Consumer Price Index
                (CPI) for
                <!-- [year] -->
                {{ injectedPeople?.get()?.country_specific?.economy?.cpi_year }}
                is

                <!-- [VND] -->
                VND
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.economy?.cpi_value,
                  )
                }}
                , showing the level of inflation in the
                <!-- [name_of_province] -->
                {{ injectedPeople?.get()?.country_specific?.location?.country }}
                .
              </p>
            </div>
          </div>
          <!--  -->
          <div class="col-4">
            <div class="col-12">
              <div
                class="border border-1 border-social-cyan rounded-3 p-3 gap-1 h-100 d-flex flex-column"
              >
                <div class="row gap-3">
                  <div class="col-12">
                    <div class="d-flex flex-row align-items-center gap-2 w-100">
                      <NbsIconDataAnalyzerPeopleEconomyIncome
                        filled
                        style="width: 50px; height: 50px"
                      />
                      <div class="">
                        <p class="fs-medium fs-7 text-neutral-800">
                          Average Income
                        </p>
                        <p class="fw-semibold fs-7 text-social-green">
                          VND
                          {{
                            numberThousandSeparator(
                              injectedPeople?.get()?.country_specific?.economy
                                ?.monthly_income_per_capita,
                            )
                          }}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="d-flex flex-row align-items-center gap-2 w-100">
                      <NbsIconDataAnalyzerPeopleEconomyGdp
                        filled
                        style="width: 50px; height: 50px"
                      />
                      <div class="">
                        <p class="fs-medium fs-7 text-neutral-800">
                          GDP / Capita
                        </p>
                        <p class="fw-semibold fs-7 text-social-green">
                          VND
                          {{
                            numberThousandSeparator(
                              injectedPeople?.get()?.country_specific?.economy
                                ?.gdp_per_capita,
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
                        style="width: 67px; height: 67px"
                      />
                      <div class="">
                        <p class="fs-medium fs-7 text-neutral-800">
                          GDP Growth Rate:
                        </p>
                        <p class="fw-semibold fs-5 text-social-green">
                          {{
                            Number(
                              injectedPeople?.get()?.country_specific?.economy
                                ?.gdp_growth,
                            ).toFixed(2)
                          }}
                          %/year
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!--  -->
        <div class="row g-2">
          <div class="col-8">
            <div
              class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mt-2 mb-2"
            >
              <p class="fs-7 fw-semibold text-black mb-1 lh-150">
                Vietnam Top 5 Industries Contributing to GDP (by Sector)
              </p>
              <p class="fs-8 fw-medium text-text-light-base-second lh-145">
                Showing the total distribution of commodity production by sector
                (26)
              </p>
            </div>
            <div class="row">
              <div class="col-6">
                <div class="">
                  <highchart :options="industryOptionsComp" />
                </div>
              </div>
              <!--  -->
              <div class="col-6">
                <div
                  class="rounded-3 border border-1 border-social-cyan p-2 d-flex flex-column gap-2"
                >
                  <div
                    v-for="(item, index) in injectedPeople?.get()
                      ?.country_specific?.economy?.gdp_industries"
                    :key="`industry-list-legend-${item.category}`"
                    class="d-flex flex-row align-items-center gap-2"
                  >
                    <div
                      class="rounded-1"
                      :style="{
                        height: '16px',
                        width: '16px',
                        'aspect-ratio': 1 / 1,
                        'background-color': industryColorArr[index],
                      }"
                    ></div>
                    <span
                      class="text-neutral-600 fw-medium fs-8 text-ellipsis-1-line"
                    >
                      {{ item.category }}
                    </span>
                  </div>
                </div>
                <!-- <div
              class="d-flex flex-row align-items-center text-green-primary mt-2 pointer gap-1"
            >
              <span
                class="fs-9 fw-bold border-1 border-bottom border-green-primary"
              >
                See All 52 Contributing Industries
              </span>
              <Icon
                name="cuida:open-in-new-tab-outline"
                class=""
                filled
                style="height: 20px; width: 20px"
              />
            </div> -->
              </div>
            </div>
          </div>
          <!--  -->
          <div class="col-4">
            <div class="col-12 h-100">
              <div
                class="border border-1 border-social-cyan rounded-3 p-3 gap-3 h-100 d-flex flex-column"
              >
                <span class="text-neutral-1000 fw-semibold fs-7">
                  Insurance Program
                </span>
                <div class="py-3 rounded-3 bg-neutral-200">
                  <div class="d-flex flex-row justify-content-center">
                    <img
                      src="@/assets/images/data-analyzer/people-insurance.png"
                      alt="people insurance"
                      height="48px"
                    />
                  </div>
                </div>
                <span class="text-neutral-800 fw-medium fs-8">
                  Regarding social insurance participation In
                  {{
                    injectedPeople?.get()?.country_specific?.economy
                      ?.latest_year
                  }},
                  {{
                    Number(
                      injectedPeople?.get()?.country_specific?.economy
                        ?.social_insurance_pct,
                    ).toFixed(2)
                  }}% of the population was covered by social insurance,
                  {{
                    Number(
                      injectedPeople?.get()?.country_specific?.economy
                        ?.health_insurance_pct,
                    ).toFixed(2)
                  }}% had health insurance and
                  {{
                    Number(
                      injectedPeople?.get()?.country_specific?.economy
                        ?.unemployment_insurance_pct,
                    ).toFixed(2)
                  }}% were engaged in unemployment insurance.
                </span>
              </div>
            </div>
          </div>
        </div>
        <!--  -->
      </div>
    </section>

    <!-- SECTION 6 -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div class="d-flex flex-column gap-4">
        <div class="d-flex flex-row align-items-center gap-2">
          <span class="fw-semibold fs-6 text-neutral-1000"> Health </span>
          <Icon
            name="mdi:warning-circle-outline"
            filled
            style="height: 23px; width: 23px"
          />
        </div>
        <!--  -->
        <span class="fw-medium fs-7 text-neutral-800">
          There are
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.health
                ?.health_facilities_total,
            )
          }}
          health facilities in the
          {{ injectedPeople?.get()?.country_specific?.location?.district }}
          area, including pharmacies, dentists, hospitals, midwives, doctors,
          clinics. The number of medical staff and doctors in this jurisdiction
          is
          {{
            numberThousandSeparator(
              Number(
                injectedPeople?.get()?.country_specific?.health
                  ?.medical_staff?.[1]?.value,
              ) +
                Number(
                  injectedPeople?.get()?.country_specific?.health
                    ?.medical_staff?.[2]?.value,
                ),
            )
          }}
          and
          {{
            numberThousandSeparator(
              Number(
                injectedPeople?.get()?.country_specific?.health
                  ?.medical_staff?.[0]?.value,
              ) +
                Number(
                  injectedPeople?.get()?.country_specific?.health
                    ?.medical_staff?.[3]?.value,
                ),
            )
          }}
          , respectively.
        </span>
        <!--  -->
        <div class="row g-3">
          <div class="col-8 mt-0">
            <div
              class="d-flex flex-row border border-2 border-social-denim-blue rounded-3 p-4 py-2 h-100 justify-content-between align-items-center"
            >
              <div>
                <p class="text-social-royal-blue fs-0 fw-semibold lh-120">
                  {{
                    numberThousandSeparator(
                      injectedPeople?.get()?.country_specific?.health
                        ?.health_facilities_total,
                    )
                  }}
                </p>
                <p class="text-neutral-700 fs-4 fw-medium">Health Facilities</p>
                <p class="text-neutral-700 fs-7 fw-medium">
                  Hospitals, Clinics, Dentist, and Pharmacies
                </p>
              </div>
              <img
                src="@/assets/images/data-analyzer/people-hospital.png"
                alt="people hospital"
                height="120px"
              />
            </div>
          </div>
          <div class="col-4 mt-0">
            <div class="row g-3 h-100">
              <div class="col-12 h-100">
                <div
                  class="d-flex flex-row justify-content-between border border-2 border-social-denim-blue rounded-3 h-100"
                >
                  <div class="py-2 pl-3 pr-1">
                    <p class="text-social-royal-blue fs-3 fw-semibold">
                      {{
                        numberThousandSeparator(
                          injectedPeople
                            ?.get()
                            ?.country_specific?.health?.medical_staff?.reduce(
                              (a, b) => a + b.value,
                              0,
                            ),
                        )
                      }}
                    </p>
                    <p class="text-neutral-700 fs-6 fw-medium">
                      Medical Workers
                    </p>
                  </div>
                  <img
                    src="@/assets/images/data-analyzer/people-nurse.png"
                    alt="people nurse"
                    height="80px"
                    class="mt-auto"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="col-6">
            <div class="d-flex flex-column gap-2">
              <p class="text-black fs-7 fw-semibold">
                Malnutrition and Disease Information
              </p>
              <p class="text-neutral-800 fs-7 fw-medium">
                Additionally, in
                <!-- [name_of_province] -->
                {{
                  injectedPeople?.get()?.country_specific?.location?.province
                }}
                , the prevalence of malnutrition (height for age) among under-5
                children was
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.health
                      ?.height_for_age_malnutrition,
                  )
                }}%. Meanwhile, there were
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.health
                      ?.aids_deaths_5_years_total,
                  )
                }}
                number of people infected and died of HIV/AIDS in the province,
                or averagely
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.health
                      ?.aids_deaths_5_years_avg,
                  )
                }}
                number of people infected and died annually from
                <!-- [year - 5] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.health
                      ?.aids_deaths_latest_year,
                  ) - 5
                }}
                to
                <!-- [latest_year] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.health
                      ?.aids_deaths_latest_year,
                  )
                }}
                .
              </p>
              <p class="text-black fs-7 fw-semibold mt-2">Vaccination</p>
              <p class="text-neutral-800 fs-7 fw-medium">
                In
                <!-- [latest_year] -->
                {{
                  injectedPeople?.get()?.country_specific?.health
                    ?.children_vaccination_latest_year
                }}, the percentage of fully vaccinated infant reached
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.health
                      ?.children_vaccination_latest_value,
                  ).toFixed(2)
                }}%, an
                <!-- [increase/decrease] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.health
                      ?.children_vaccination_diff,
                  ) > 0
                    ? "increase"
                    : "decrease"
                }}
                of
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.health
                      ?.children_vaccination_diff,
                  ).toFixed(2)
                }}% points compared to that in
                <!-- [latest_year - 1] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.health
                      ?.children_vaccination_latest_year,
                  ) - 1
                }}.
              </p>
            </div>
          </div>
          <div class="col-6">
            <div class="row g-3">
              <div class="col-12">
                <div
                  class="d-flex flex-row border border-2 border-social-denim-blue rounded-3 p-3 h-100 justify-content-between align-items-center gap-3"
                >
                  <div class="">
                    <img
                      src="@/assets/images/data-analyzer/people-hiv.png"
                      alt="people hiv"
                      height="66px"
                    />
                  </div>
                  <div class="d-flex flex-column gap-2">
                    <p class="text-social-royal-blue fs-6 fw-semibold">
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific?.health
                            ?.aids_deaths_5_years_avg,
                        )
                      }}
                      People/year
                    </p>
                    <p class="text-neutral-700 fs-8 fw-medium">
                      Infected and died by HIV / AIDS from
                      {{
                        Number(
                          injectedPeople?.get()?.country_specific?.health
                            ?.aids_deaths_latest_year,
                        ) - 5
                      }}
                      –
                      {{
                        Number(
                          injectedPeople?.get()?.country_specific?.health
                            ?.aids_deaths_latest_year,
                        )
                      }}
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-12">
                <div
                  class="d-flex flex-row border border-2 border-social-denim-blue rounded-3 p-3 h-100 justify-content-between align-items-center gap-3"
                >
                  <div class="">
                    <img
                      src="@/assets/images/data-analyzer/people-vaccine.png"
                      alt="people vaccine"
                      height="66px"
                    />
                  </div>
                  <div class="d-flex flex-column gap-2">
                    <p class="text-social-royal-blue fs-6 fw-semibold">
                      {{
                        Number(
                          injectedPeople?.get()?.country_specific?.health
                            ?.children_vaccination_latest_value,
                        ).toFixed(2)
                      }}% of infant have been vaccinated
                    </p>
                    <p class="text-neutral-700 fs-8 fw-medium">
                      {{
                        Number(
                          injectedPeople?.get()?.country_specific?.health
                            ?.children_vaccination_diff,
                        ) > 0
                          ? "Increase"
                          : "Decrease"
                      }}
                      <span
                        :class="
                          Number(
                            injectedPeople?.get()?.country_specific?.health
                              ?.children_vaccination_diff,
                          ) > 0
                            ? 'text-success-400'
                            : 'text-error-300'
                        "
                      >
                        {{
                          Math.abs(
                            Number(
                              injectedPeople?.get()?.country_specific?.health
                                ?.children_vaccination_diff,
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
      </div>
    </section>

    <!-- SECTION 7 -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div class="d-flex flex-column gap-4">
        <div class="d-flex flex-row align-items-center gap-2">
          <span class="fw-semibold fs-6 text-neutral-1000">
            Housing and Human Settlements
          </span>
          <Icon
            name="mdi:warning-circle-outline"
            filled
            style="height: 23px; width: 23px"
          />
        </div>
        <div class="row">
          <div class="col-6">
            <div class="d-flex flex-column gap-2">
              <p class="text-black fs-7 fw-semibold">Household</p>
              <p class="text-neutral-800 fs-7 fw-medium">
                In
                <!-- [latest_year] -->
                {{ injectedPeople?.get()?.country_specific?.hhs?.latest_year }}
                ,
                <!-- [name of province] -->
                {{
                  injectedPeople?.get()?.country_specific?.location?.province
                }}
                saw
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.national_electricity_pct,
                  ).toFixed(2)
                }}% of households using electricity from the national grid for
                their daily needs. The proportion of households residing in
                durable structures reached
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.house_structures[2].value,
                  ).toFixed(2)
                }}
                %, while
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.house_structures[1].value,
                  ).toFixed(2)
                }}
                % lived in semi-permanent houses, and
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.house_structures[2].value,
                  ).toFixed(2)
                }}
                % resided in simple permanent house.
              </p>
              <p class="text-black fs-7 fw-semibold mt-2">Water</p>
              <p class="text-neutral-800 fs-7 fw-medium">
                In
                <!-- [latest_year] -->
                {{
                  injectedPeople?.get()?.country_specific?.hhs
                    ?.water_source_latest_year
                }}, the percentage of population accessing hygienic water
                sources was
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.water_source_hygienic_pct,
                  ).toFixed(2)
                }}%, and
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.water_source_centralized_pct,
                  ).toFixed(2)
                }}% of the urban population was served by a centralized water
                supply system providing clean water.
              </p>
            </div>
          </div>
          <div class="col-6">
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
                    v-for="(item, index) in injectedPeople?.get()
                      ?.country_specific?.hhs?.house_structures"
                    :key="`detail-people-viet-housing-${index}`"
                    class="col-6"
                  >
                    <div
                      class="d-flex flex-column gap-0 justify-content-center align-items-center py-2 border-end border-bottom h-100"
                    >
                      <span class="text-tertiary-600 fw-semibold fs-5">
                        {{ Number(item.value).toFixed(2) }}%
                      </span>
                      <span class="text-neutral-800 fw-medium fs-7 text-center">
                        {{ item.category }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 8 -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <div class="">
        <img
          src="@/assets/images/data-analyzer/people-background-sewage-wide.png"
          alt="people background sewage"
          width="100%"
        />
        <div class="bg-secondary-600 p-3 pb-5 text-white">
          <div class="text-left pt-2 mb-4">
            <p class="fw-semibold fs-6 mb-3">Toilet and Waste</p>
          </div>
          <div class="row g-3">
            <div class="col-4">
              <p class="fw-medium fs-8">
                In
                <!-- [latest_year] -->
                {{
                  injectedPeople?.get()?.country_specific?.hhs
                    ?.water_source_latest_year
                }},
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.solid_waste_collected,
                  )
                }}
                tons of solid waste were collected, with

                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.solid_waste_collected_national_criteria,
                  )
                }}
                tons of this waste treated in accordance with national criteria.
                Additionally,
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.toilet_usage_pct,
                  ).toFixed(2)
                }}% of the province’s population used toilets on a daily basis.
              </p>
            </div>
            <div class="col-4">
              <div
                class="d-flex flex-row bg-white rounded-3 p-3 h-100 align-items-center gap-1"
              >
                <div class="d-flex flex-column gap-1">
                  <span class="text-secondary-500 fw-semibold fs-5">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.hhs
                          ?.solid_waste_collected,
                      )
                    }}
                    ton
                  </span>
                  <span class="text-neutral-800 fw-medium fs-8">
                    of solid waste are treated in accordance in 2023
                  </span>
                </div>
                <img
                  src="@/assets/images/data-analyzer/people-solid-waste.png"
                  alt="people toilet"
                  height="75px"
                />
              </div>
            </div>
            <div class="col-4">
              <div
                class="d-flex flex-row bg-white rounded-3 p-3 h-100 align-items-center gap-1"
              >
                <div class="d-flex flex-column gap-1">
                  <span class="text-secondary-500 fw-semibold fs-5">
                    {{
                      Number(
                        injectedPeople?.get()?.country_specific?.hhs
                          ?.toilet_usage_pct,
                      ).toFixed(2)
                    }}%
                  </span>
                  <span class="text-neutral-800 fw-medium fs-8">
                    of population Used toilets a daily basis
                  </span>
                </div>
                <img
                  src="@/assets/images/data-analyzer/people-toilet.png"
                  alt="people toilet"
                  height="75px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!--  -->

    <section class="pb-3" :class="isModal ? 'px-4' : ''">
      <div class="d-flex flex-column gap-4">
        <div class="d-flex flex-row align-items-center gap-2">
          <span class="fw-semibold fs-6 text-neutral-1000">
            Land use by province
          </span>
          <Icon
            name="mdi:warning-circle-outline"
            filled
            style="height: 23px; width: 23px"
          />
        </div>
        <div class="d-flex flex-column gap-3">
          <p class="text-neutral-700 fw-medium fs-8">
            As of
            <!-- [latest_year] -->
            {{ injectedPeople?.get()?.country_specific?.land_use?.latest_year }}
            , land use in
            <!-- [name_of_province] -->
            {{ injectedPeople?.get()?.country_specific?.location?.province }}
            was categorized as follows:
          </p>
          <div class="row g-2">
            <div class="col-4">
              <ul>
                <li>
                  <span class="text-neutral-700 fw-medium fs-8">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.land_use
                          ?.agricultural_production_land,
                      )
                    }}
                    thousand hectares were dedicated to agricultural production,
                  </span>
                </li>
                <li>
                  <span class="text-neutral-700 fw-medium fs-8">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.land_use
                          ?.forestry_land,
                      )
                    }}
                    thousand hectares were used for forestry,
                  </span>
                </li>
                <li>
                  <span class="text-neutral-700 fw-medium fs-8">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.land_use
                          ?.homestead_land,
                      )
                    }}
                    thousand hectares were allocated for homestead purposes, and
                  </span>
                </li>
                <li>
                  <span class="text-neutral-700 fw-medium fs-8">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.land_use
                          ?.specially_used_land,
                      )
                    }}
                    thousand hectares were designated as specially used land.
                  </span>
                </li>
              </ul>
            </div>
            <div class="col-8">
              <div>
                <img
                  src="@/assets/images/data-analyzer/people-land-use.png"
                  alt="people land use"
                  width="100%"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!--  -->
  </div>
</template>

<style lang="scss" scoped>
.bg-section {
  // background: url("assets/images/condition-detail/bg-people.png");
  // background-position: center;
  // background-size: cover;
  // background-repeat: no-repeat;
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
