<script lang="ts">
import Highcharts, { SeriesColumnOptions } from "highcharts";
// import {
//   peopleProvider,
//   type TPeopleProvider,
// } from "~/components/map/provider";

import { PeopleIDDto } from "..";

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

export default defineNuxtComponent({
  setup() {
    const config = useRuntimeConfig();
    const injectedPeople = inject<TPeopleProvider<PeopleIDDto>>(peopleProvider);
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
        key: "air_eceran_yang_dibeli",
        label: "Air Eceran yang dibeli",
        url: AirEceranyangdibeli,
      },
      {
        key: "air_isi_ulang",
        label: "Air Isi Ulang",
        url: AirIsiUlang,
      },
      {
        key: "air_kemasan",
        label: "Air Kemasan",
        url: AirKemasan,
      },
      {
        key: "air_ledeng/perpipaan",
        label: "Air Ledeng/Perpipaan",
        url: AirLedengatauPerpipaan,
      },
      {
        key: "air_permukaan",
        label: "Air Permukaan",
        url: AirPermukaan,
      },
      {
        key: "hidran_air",
        label: "Hidran Air",
        url: HidranAir,
      },
      {
        key: "mata_air_terlindung",
        label: "Mata Air Terlindungi",
        url: MataAirTerlindungi,
      },
      {
        key: "mata_air_tidak_terlindung",
        label: "Mata Air tidak terlindungi",
        url: MataAirtidakterlindungi,
      },
      {
        key: "penampungan_air_hujan",
        label: "Penampungan Air Hujan",
        url: PenampunganAirHujan,
      },
      {
        key: "sumur_bor/pompa",
        label: "Sumur bor/pompa",
        url: SumurBor,
      },
      {
        key: "sumur_gali_terlindung",
        label: "Sumur Gali Terlindung",
        url: SumurGaliTerlindung,
      },
      {
        key: "sumur_gali_tidak_terlindung",
        label: "Sumur Gali Tidak Terlindung",
        url: SumurGaliTidakTerlindung,
      },
      {
        key: "terminal_air",
        label: "Terminal Air",
        url: TerminalAir,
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
    };
  },
  data() {
    return {
      //   data: null as PeopleDto | null,
    };
  },
  computed: {
    ageDistributionOptionsComp() {
      const ageCategory: Record<
        string,
        Array<{ age_group: string; population: number }>
      > = {};

      this.injectedPeople
        ?.get()
        ?.country_specific?.demography?.age_group.forEach((item) => {
          if (!Object.keys(ageCategory).includes(item.age_category)) {
            ageCategory[item.age_category] = [];
          }
          ageCategory[item.age_category].push(item);
        });

      let ind = 0;

      const series: SeriesColumnOptions[] = Object.entries(ageCategory).map(
        (item, index) => {
          const [key, value] = item;

          const data: Array<Object> = [];

          value.forEach((itemm) => {
            data.push({
              name: itemm.age_group,
              x: ind,
              y: itemm.population,
            });

            ind = ind + 1;
          });

          return {
            name: key,
            type: "column",
            color: this.ageColorArr[index],
            data,
            enableMouseTracking: false,
          };
        },
      );

      const test = {
        chart: {
          type: "column",
          height: "300",
          marginTop: 5,
        },
        yAxis: {
          title: {
            text: "Number of Population (in thousand)",
            style: {
              fontSize: "10px",
            },
          },
        },
        xAxis: {
          categories: this.injectedPeople
            ?.get()
            ?.country_specific?.demography?.age_group.map(
              (item) => item.age_group,
            ),
          labels: {
            style: {
              fontSize: "10px",
            },
          },
          offset: 10,
        },
        tooltip: {
          formatter: function () {
            return (
              "<b>Age " +
              this.x +
              "</b><br/>" +
              "Number of people: " +
              numberThousandSeparator(this.y)
            );
          },
        },
        // legend: {
        //   enabled: false,
        // },
        // legend: {
        //   labelFormatter: function () {
        //     if (this.data.length > 0) {
        //       return this.data[0].category;
        //     } else {
        //       return this.name;
        //     }
        //   },
        // },
        title: {
          text: undefined,
        },
        plotOptions: {
          column: {
            pointWidth: 20,
            groupPadding: 0.5,
            borderRadius: 0,
          },
        },
        // series: this.injectedPeople
        //   ?.get()
        //   ?.country_specific?.demography?.age_group.map((item, index) => ({
        //     name: item.age_group,
        //     type: "column",
        //     data: [{ x: index, y: item.population }],
        //     color: "#FF925C",
        //     enableMouseTracking: false,
        //   })),
        series,
      } as Highcharts.Options;

      return test;
    },
    economicOptionsComp() {
      const gpdArr = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.current_price_chart.map((item) => ({
          y: Number(item.gdp),
          x: new Date(Number(item.years), 0, 1).getTime(),
        }));

      const giniArr = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.current_price_chart.map((item) => ({
          y: Number(item.gini),
          x: new Date(Number(item.years), 0, 1).getTime(),
        }));
      const povArr = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.current_price_chart.map((item) => ({
          y: Number(item.poverty),
          x: new Date(Number(item.years), 0, 1).getTime(),
        }));

      const temp = {
        chart: {
          type: "column",
          height: "240",
          marginTop: 5,
        },
        yAxis: [
          {
            title: {
              text: "GDP, Net Income",
              style: {
                fontSize: "10px",
              },
            },
          },
          {
            visible: false,
            title: {
              text: "Gini Ratio",
              style: {
                fontSize: "10px",
              },
            },
          },
          {
            visible: false,
            title: {
              text: "Poverty Line",
              style: {
                fontSize: "10px",
              },
            },
          },
        ],
        xAxis: {
          type: "datetime",
          //   labels: {
          //     formatter: function () {
          //       return Highcharts.dateFormat("%Y", this.value - 1);
          //     },
          //   },
        },
        // tooltip: {
        //   formatter: function () {
        //     return (
        //       "<b>Age " + this.x + "</b><br/>" + "Number of people: " + this.y
        //     );
        //   },
        // },
        tooltip: {
          shared: true,
        },
        title: {
          text: undefined,
        },
        // plotOptions: {
        //   series: {
        //     pointStart: Date.UTC(1990, 1, 4),
        //     pointInterval: 12 * 30 * 24 * 3600 * 1000, // one year
        //   },
        // },
        series: [
          {
            name: "GDP",
            enableMouseTracking: false,
            type: "column",
            data: gpdArr,
            color: "#45C5B8",
          },
          {
            name: "Gini Ratio Line",
            enableMouseTracking: false,
            type: "line",
            yAxis: 1,
            data: giniArr,
            // tooltip: {
            //   pointFormatter: function () {
            //     return `${this.y}`;
            //   },
            // },
            color: "#129285",
          },
          {
            name: "Poverty Line",
            enableMouseTracking: false,
            type: "line",
            yAxis: 2,
            data: povArr,
            tooltip: {
              valueSuffix: "%",
            },
            color: "#129285",
            dashStyle: "Dash",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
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
            // name: "Registrations",
            colorByPoint: true,
            // @ts-ignore Outdated type
            innerSize: "75%",
            size: "100%",
            enableMouseTracking: false,
            data: this.injectedPeople
              ?.get()
              ?.country_specific.economy.industries.map((item, index) => ({
                name: item.industry,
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
    stuntingOptionsComp() {
      const temp = {
        chart: {
          type: "column",
          height: "240",
          marginTop: 5,
        },
        yAxis: {
          title: {
            text: undefined,
            // style: {
            //   fontSize: "10px",
            // },
          },
          labels: {
            formatter: function () {
              return "" + this.value + "%";
            },
          },
        },
        xAxis: {
          categories: ["Stunting", "Wasting", "Underweight", "Overweight"],
          labels: {
            style: {
              fontSize: "10px",
            },
          },
          offset: 5,
        },
        tooltip: {
          formatter: function () {
            return "<b>" + this.x + "</b><br/>" + "Percentage: " + this.y + "%";
          },
        },
        legend: {
          enabled: false,
        },
        // legend: {
        //   labelFormatter: function () {
        //     if (this.data.length > 0) {
        //       return this.data[0].category;
        //     } else {
        //       return this.name;
        //     }
        //   },
        // },
        title: {
          text: undefined,
        },
        plotOptions: {
          column: {
            pointWidth: 40,
            groupPadding: 0.5,
            // borderRadius: 0,
          },
        },
        series: [
          {
            name: "Stunting",
            type: "column",
            enableMouseTracking: false,
            data: [
              {
                x: 0,
                y: this.injectedPeople?.get()?.country_specific.health
                  .stunting_pct,
              },
            ],
            color: "#8797FF",
          },
          {
            name: "Wasting",
            type: "column",
            enableMouseTracking: false,
            data: [
              {
                x: 1,
                y: this.injectedPeople?.get()?.country_specific.health
                  .wasting_pct,
              },
            ],
            color: "#6E81FF",
          },
          {
            name: "Underweight",
            type: "column",
            enableMouseTracking: false,
            data: [
              {
                x: 2,
                y: this.injectedPeople?.get()?.country_specific.health
                  .underweight_pct,
              },
            ],
            color: "#4457D1",
          },
          {
            name: "Overweight",
            type: "column",
            enableMouseTracking: false,
            data: [
              {
                x: 3,
                y: this.injectedPeople?.get()?.country_specific.health
                  .overweight_pct,
              },
            ],
            color: "#33429E",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    waterOptionsComp() {
      const temp = {
        chart: {
          type: "column",
          custom: {},
          // events: {
          //   render() {
          //     const series = this.series[0];
          //     const customLabel = this.renderer
          //       .label(
          //         "<span style='font-size: small'><b>8,342L</b></span><br/>Total Water Supply",
          //         series.center[0] + this.plotLeft,
          //       )
          //       .css({
          //         color: "#000",
          //         textAnchor: "middle",
          //       })
          //       .add();

          //     const y =
          //       series.center[1] +
          //       this.plotTop -
          //       customLabel.attr("height") / 2;

          //     customLabel.attr({
          //       y,
          //     });

          //     customLabel.css({
          //       fontSize: `${series.center[2] / 14}px`,
          //       fontWeight: "500",
          //       color: "#68727D",
          //     });
          //   },
          // },
          height: "350",
          backgroundColor: "transparent",
        },
        title: {
          text: undefined,
        },
        yAxis: {
          title: {
            text: "Percentage",
          },
          labels: {
            formatter: function () {
              return "" + this.value + "%";
            },
          },
        },
        xAxis: {
          categories: this.injectedPeople
            ?.get()
            ?.country_specific?.water?.safe_source.map((item) => item.source),
          labels: {
            style: {
              fontSize: "10px",
            },
          },
        },
        tooltip: {
          formatter: function () {
            return (
              "<b>" +
              this.series.name +
              "</b><br/>Percentage: " +
              "" +
              this.y +
              "%"
            );
          },
        },

        series: this.injectedPeople
          ?.get()
          ?.country_specific.water.safe_source.map((item, index) => ({
            name: item.source,
            type: "column",
            enableMouseTracking: false,
            data: [
              {
                x: index,
                y: Number(item.percentage),
              },
            ],
            color: this.waterSourceMappingArr[index],
          })),
        plotOptions: {
          column: {
            pointWidth: 20,
          },
        },
        legend: {
          enabled: true,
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
              <span class="text-tertiary-600 fs-7 fw-semibold"
                >{{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography.general
                      ?.population,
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
              <span class="text-neutral-800 fs-9 fw-medium"
                >Population Density</span
              >
              <span class="text-tertiary-600 fs-7 fw-semibold"
                >{{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography.general
                      ?.density,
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
              <NbsIconDataAnalyzerPeopleProjectImpact
                filled
                style="width: 40px; height: 40px"
              />
              <span class="text-neutral-800 fs-9 fw-medium"
                >Project Impact</span
              >
              <span class="text-tertiary-600 fs-7 fw-semibold"
                >{{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography.general
                      ?.household,
                  )
                }}
                Households</span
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
              <span class="text-tertiary-600 fs-7 fw-semibold"
                >{{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography.general
                      ?.growth,
                  )
                }}% /year</span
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
          Indonesian Population Distribution by Age Group (in Thousands)
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the full picture of demographic age in the jurisdiction, by
          the availability of age group within the statistics.
        </p>
      </div>

      <!-- POPULATION CHART -->
      <div class="mb-4">
        <highchart :options="ageDistributionOptionsComp" />
      </div>

      <!-- SECTION 3 -->
      <div class="mb-4">
        <div class="row g-2">
          <div class="col-6 mt-0">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-tertiary-700 fs-7 fw-semibold"
                >{{
                  Number(
                    injectedPeople?.get()?.country_specific.employment.general
                      .unemployment_rate,
                  ).toFixed(2)
                }}% of community</span
              >
              <span class="text-neutral-700 fs-9 fw-medium"
                >are unemployed
              </span>
            </div>
          </div>
          <div class="col-6 mt-0">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-tertiary-700 fs-7 fw-semibold"
                >{{
                  Number(
                    injectedPeople?.get()?.country_specific.employment.general
                      .underemployment_rate,
                  ).toFixed(2)
                }}% of community</span
              >
              <span class="text-neutral-700 fs-9 fw-medium">
                are underemployment
              </span>
            </div>
          </div>
          <div class="col-12">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-1"
            >
              <span class="text-neutral-700 fs-9 fw-medium">
                The majority of employment status are:
              </span>
              <div>
                <ol class="text-tertiary-700 fs-8 fw-medium pl-3">
                  <li
                    v-for="item in injectedPeople?.get()?.country_specific
                      .employment.status"
                    :key="`highlight-employment-status-${item.category}`"
                  >
                    <span>
                      {{ item.category }}
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 4 -->
      <div class="mb-3">
        <div class="col-12">
          <div
            class="border border-1 border-orange-primary rounded-3 p-2 gap-1 h-100"
          >
            <div class="row">
              <div class="col-6">
                <div>
                  <span class="text-neutral-700 fs-9 fw-medium">
                    Graduated from School
                  </span>
                  <div class="d-flex flex-row align-items-center mt-2 gap-2">
                    <NbsIconDataAnalyzerPeopleTie
                      filled
                      style="width: auto; height: 40px"
                      class="ms-2 mb-1"
                    />
                    <span class="text-warning-500 fs-7 fw-semibold"
                      >{{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific.education
                            .total_school,
                        )
                      }}
                      People</span
                    >
                  </div>
                </div>
              </div>
              <!-- <div class="vr"></div> -->
              <div class="col-6 border-1 border-start border-warning-400">
                <div>
                  <span class="text-neutral-700 fs-9 fw-medium">
                    Graduated from University
                  </span>
                  <div class="d-flex flex-row align-items-center mt-2 gap-2">
                    <NbsIconDataAnalyzerPeopleGraduationHat
                      filled
                      style="width: auto; height: 40px"
                      class="ms-2 mb-1"
                    />
                    <span class="text-warning-500 fs-7 fw-semibold"
                      >{{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific.education
                            .total_university,
                        )
                      }}
                      People</span
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 5 -->
      <div class="mb-4">
        <div class="col-12 position-relative bg-warning-500 p-2 pr-1 rounded-3">
          <div
            class="d-flex flex-row align-items-center justify-content-between"
          >
            <div class="pl-3">
              <p class="fw-semibold fs-6 text-white">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.education
                      .total_literacy,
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
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Indonesia GDP per Capita, Net Income, and Gini Ratio (Current Prices)
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          To assess economic distribution, comparing the GDP per capita with the
          poverty line, average net income and gini ratio, offering insight into
          the distribution of income relative to the average.
        </p>
      </div>

      <!-- GDP GINI CHART -->
      <div class="mb-4">
        <highchart :options="economicOptionsComp" />
      </div>

      <!-- SECTION 7 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Top 5 Industries Contributing to Indonesia’s GDP
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing top 5 distribution of GDP among 52 sectors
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
                  .economy.industries"
                :key="`industry-list-legend-${item.industry}`"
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
                  {{ item.industry }}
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
                      Rp
                      {{
                        numberThousandSeparator(
                          Number(
                            injectedPeople?.get()?.country_specific.economy
                              .net_income_average,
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
                      Rp
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific.economy
                            .gdp_capita,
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
                            .growth_rate,
                        ).toFixed(2)
                      }}%/year
                    </p>
                  </div>
                </div>
              </div>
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
                <p class="text-social-royal-blue fs-0 fw-semibold lh-120">
                  {{
                    numberThousandSeparator(
                      injectedPeople?.get()?.health.facilities,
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
                height="120px"
              />
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-row justify-content-between border border-2 border-social-denim-blue rounded-3 h-100"
            >
              <div class="py-2 pl-2 pr-1">
                <p class="text-social-royal-blue fs-6 fw-semibold">
                  {{
                    numberThousandSeparator(
                      injectedPeople?.get()?.country_specific.health
                        .total_medical_worker,
                    )
                  }}
                </p>
                <p class="text-neutral-700 fs-8 fw-medium">Medical Workers</p>
              </div>
              <img
                src="@/assets/images/data-analyzer/people-nurse.png"
                alt="people nurse"
                width="60px"
              />
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-row justify-content-between border border-2 border-social-denim-blue rounded-3 h-100"
            >
              <div class="py-2 pl-2 pr-1">
                <p class="text-social-royal-blue fs-6 fw-semibold">
                  {{
                    numberThousandSeparator(
                      injectedPeople?.get()?.country_specific.health
                        .total_doctor,
                    )
                  }}
                </p>
                <p class="text-neutral-700 fs-8 fw-medium">Doctors</p>
              </div>
              <img
                src="@/assets/images/data-analyzer/people-doctor.png"
                alt="people doctor"
                width="60px"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 10 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-denim-blue pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Stunting and Nutritional Status of Children Under 5
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the distribution of stunting rate among children under 5 y.o
        </p>
      </div>

      <!-- STUNTING CHART -->
      <div class="mb-4">
        <highchart :options="stuntingOptionsComp" />
      </div>

      <!-- SECTION 10 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-royal-blue pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Top 3 Drinking Water Source in
          {{ injectedPeople?.get()?.country_specific.location.country }}
        </p>
      </div>

      <!-- SECTION 11 -->
      <div class="d-flex flex-column gap-3 mb-3">
        <div
          v-for="item in injectedPeople?.get()?.country_specific.water
            .drink_source"
          :key="`highlight-drink-source-${item.source}`"
          class="d-flex flex-row justify-content-between align-items-center"
        >
          <div class="d-flex flex-row align-items-center gap-3">
            <img
              :src="
                drinkSourceMappingArr.find(
                  (itemArr) => itemArr.key === item.code,
                )?.url
              "
              :alt="`${item.source}`"
              width="60px"
            />
            <div>
              <p class="fw-semibold fs-9 text-neutral-700 mb-1">
                {{ item.source }}
              </p>
              <!-- <p class="fw-medium fs-10 text-neutral-600">44.342 L / hari</p> -->
            </div>
          </div>
          <!-- style="width: 60px" -->
          <div class="rounded-3 p-2 bg-social-light-blue text-center">
            <span class="fw-medium fw-8 text-secondary-500"
              >{{ Number(item.percentage).toFixed(2) }}%</span
            >
          </div>
        </div>
      </div>

      <!-- SECTION 12 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-royal-blue pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Access to Safe Drinking Water in Indonesia
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing Proportion of household with safe access to drinking water
        </p>
      </div>

      <!-- DRINKING WATER CHART -->
      <div class="mb-2">
        <div class="row">
          <div class="col-12">
            <highchart :options="waterOptionsComp" />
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
            <p class="fw-semibold fs-8 mb-2">Wastewater</p>
            <p class="fw-medium fs-9">
              The majority of wastewater disposal from bathrooms/kitchens goes
              to:
            </p>
          </div>
          <div class="row g-3">
            <div class="col-6">
              <div class="d-flex flex-column align-items-center">
                <img
                  src="@/assets/images/data-analyzer/people-water-covered-storage.png"
                  alt="people water covered storage"
                  width="90px"
                />
                <div
                  class="d-flex flex-row align-items-center justify-content-between gap-2 w-100"
                >
                  <div class="w-100">
                    <p class="fw-semibold fs-9 text-white mx-auto text-center">
                      Covered Storage
                    </p>
                  </div>
                  <div
                    class="p-1 bg-white text-secondary-500 rounded-3 fs-9 fw-semibold"
                  >
                    {{
                      Number(
                        injectedPeople
                          ?.get()
                          ?.country_specific.water.waste_source.find(
                            (item) => item.source === "Covered Storage",
                          )?.percentage,
                      ).toFixed(0)
                    }}%
                  </div>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="d-flex flex-column align-items-center">
                <img
                  src="@/assets/images/data-analyzer/people-water-open-storage.png"
                  alt="people water open storage"
                  width="90px"
                />
                <div
                  class="d-flex flex-row align-items-center justify-content-between gap-2 w-100"
                >
                  <div class="w-100">
                    <p class="fw-semibold fs-9 text-white mx-auto text-center">
                      Open Storage
                    </p>
                  </div>
                  <div
                    class="p-1 bg-white text-secondary-500 rounded-3 fs-9 fw-semibold"
                  >
                    {{
                      Number(
                        injectedPeople
                          ?.get()
                          ?.country_specific.water.waste_source.find(
                            (item) => item.source === "Open Storage",
                          )?.percentage,
                      ).toFixed(0)
                    }}%
                  </div>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="d-flex flex-column align-items-center">
                <img
                  src="@/assets/images/data-analyzer/people-water-direct-to-river.png"
                  alt="people water direct to river"
                  width="90px"
                />
                <div
                  class="d-flex flex-row align-items-center justify-content-between gap-2 w-100"
                >
                  <div class="w-100">
                    <p class="fw-semibold fs-9 text-white mx-auto text-center">
                      Direct to Drainage/River
                    </p>
                  </div>
                  <div
                    class="p-1 bg-white text-secondary-500 rounded-3 fs-9 fw-semibold"
                  >
                    {{
                      Number(
                        injectedPeople
                          ?.get()
                          ?.country_specific.water.waste_source.find(
                            (item) =>
                              item.source === "Direct to Drainage/River",
                          )?.percentage,
                      ).toFixed(0)
                    }}%
                  </div>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="d-flex flex-column align-items-center">
                <img
                  src="@/assets/images/data-analyzer/people-water-no-storage.png"
                  alt="people water no storage"
                  width="90px"
                />
                <div
                  class="d-flex flex-row align-items-center justify-content-between gap-2 w-100"
                >
                  <div class="w-100">
                    <p class="fw-semibold fs-9 text-white mx-auto text-center">
                      No Storage (On the ground)
                    </p>
                  </div>
                  <div
                    class="p-1 bg-white text-secondary-500 rounded-3 fs-9 fw-semibold"
                  >
                    {{
                      Number(
                        injectedPeople
                          ?.get()
                          ?.country_specific.water.waste_source.find(
                            (item) =>
                              item.source === "No Storage (On the ground)",
                          )?.percentage,
                      ).toFixed(0)
                    }}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!--  -->
    </div>
  </section>
</template>
