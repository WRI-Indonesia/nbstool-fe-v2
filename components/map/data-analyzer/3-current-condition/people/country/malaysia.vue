<script lang="ts">
import Highcharts, { SeriesColumnOptions } from "highcharts";
// import {
//   peopleProvider,
//   type TPeopleProvider,
// } from "~/components/map/provider";
import { PeopleMYDto } from "..";
import { useAuthStore } from "~/store/auth";
import { peopleProvider, TPeopleProvider } from "~/components/map/provider";

import AccomodationAndFoodServiceActivities from "assets/images/data-analyzer/industry/people-industry-accomodation-food-service.png";
import ActivitiesOfHouseholdsAsEmployers from "assets/images/data-analyzer/industry/people-industry-activities-of-household.png";
import AdministrativeAndSupportServiceActivities from "assets/images/data-analyzer/industry/people-industry-administrative-and-support.png";
import AgricultureForestryAndFishing from "assets/images/data-analyzer/industry/people-industry-agriculture-forestry-fishing.png";
import ArtsEntertainmentAndRecreation from "assets/images/data-analyzer/industry/people-industry-arts-entertainment-recreation.png";
import Construction from "assets/images/data-analyzer/industry/people-industry-construction.png";
import Education from "assets/images/data-analyzer/industry/people-industry-education.png";
import ElectricityGasSteamAndAirConditioningSupply from "assets/images/data-analyzer/industry/people-industry-electricity-gas-steam-ac.png";
import FinancialAndInsurancetakafulActivities from "assets/images/data-analyzer/industry/people-industry-financial-insurance.png";
import HumanHealthAndSocialWorkActivities from "assets/images/data-analyzer/industry/people-industry-human-health-social.png";
import InformationAndCommunication from "assets/images/data-analyzer/industry/people-industry-information-communication.png";
import Manufacturing from "assets/images/data-analyzer/industry/people-industry-manufacturing.png";
import MiningAndQuarrying from "assets/images/data-analyzer/industry/people-industry-mining-quarrying.png";
import OtherServiceActivities from "assets/images/data-analyzer/industry/people-industry-other-service.png";
import ProfessionalScientificAndTechnicalActivities from "assets/images/data-analyzer/industry/people-industry-professional-scientific-techincal.png";
import PublicAdministrationAndDefenceCompulsorySocialSecurity from "assets/images/data-analyzer/industry/people-industry-public-administration-defence-social-security.png";
import RealEstateActivities from "assets/images/data-analyzer/industry/people-industry-real-estate.png";
import TransportationAndStorage from "assets/images/data-analyzer/industry/people-industry-transportation-storage.png";
import WaterSupplySewerageWasteManagementAndRemediationActivities from "assets/images/data-analyzer/industry/people-industry-water.png";
import WholesaleAndRetailTradeRepairOfMotorVehiclesAndMotorcycles from "assets/images/data-analyzer/industry/people-industry-wholesale-retail-motorcycle.png";

export default defineNuxtComponent({
  setup() {
    // @ts-ignore module
    Highcharts.Templating.helpers.abs = (value) => Math.abs(value);

    const config = useRuntimeConfig();
    const injectedPeople = inject<TPeopleProvider<PeopleMYDto>>(peopleProvider);
    const auth = useAuthStore();

    const industryColorArr = [
      "#129285",
      "#2CAC9F",
      "#45C5B8",
      "#73D4CA",
      "#A2E2DC",
      "#DAEDE9",
    ];

    const industryMappingArr = [
      {
        key: "accomodation_and_food_service_activities",
        url: AccomodationAndFoodServiceActivities,
      },
      {
        key: "activities_of_households_as_employers",
        url: ActivitiesOfHouseholdsAsEmployers,
      },
      {
        key: "administrative_and_support_service_activities",
        url: AdministrativeAndSupportServiceActivities,
      },
      {
        key: "agriculture_forestry_and_fishing",
        url: AgricultureForestryAndFishing,
      },
      {
        key: "arts_entertainment_and_recreation",
        url: ArtsEntertainmentAndRecreation,
      },
      {
        key: "construction",
        url: Construction,
      },
      {
        key: "education",
        url: Education,
      },
      {
        key: "electricity_gas_steam_and_air_conditioning_supply",
        url: ElectricityGasSteamAndAirConditioningSupply,
      },
      {
        key: "financial_and_insurancetakaful_activities",
        url: FinancialAndInsurancetakafulActivities,
      },
      {
        key: "human_health_and_social_work_activities",
        url: HumanHealthAndSocialWorkActivities,
      },
      {
        key: "information_and_communication",
        url: InformationAndCommunication,
      },
      {
        key: "manufacturing",
        url: Manufacturing,
      },
      {
        key: "mining_and_quarrying",
        url: MiningAndQuarrying,
      },
      {
        key: "other_service_activities",
        url: OtherServiceActivities,
      },
      {
        key: "professional_scientific_and_technical_activities",
        url: ProfessionalScientificAndTechnicalActivities,
      },
      {
        key: "public_administration_and_defence_compulsory_social_security",
        url: PublicAdministrationAndDefenceCompulsorySocialSecurity,
      },
      {
        key: "real_estate_activities",
        url: RealEstateActivities,
      },
      {
        key: "transportation_and_storage",
        url: TransportationAndStorage,
      },
      {
        key: "water_supply_sewerage_waste_management_and_remediation_activities",
        url: WaterSupplySewerageWasteManagementAndRemediationActivities,
      },
      {
        key: "wholesale_and_retail_trade_repair_of_motor_vehicles_and_motorcycles",
        url: WholesaleAndRetailTradeRepairOfMotorVehiclesAndMotorcycles,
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

    const housingColorArr = [
      "#925719",
      "#C27422",
      "#F3912A",
      "#F5A755",
      "#FAD3AA",
      "#F8BD7F",
    ];

    return {
      apiUrl: config.public.apiUrl,
      injectedPeople,
      auth,
      industryColorArr,
      waterSourceMappingArr,
      ageColorArr,
      housingColorArr,
      industryMappingArr,
    };
  },
  data() {
    return {
      //   data: null as PeopleDto | null,
    };
  },
  computed: {
    economicOptionsComp() {
      const gpdArr = this.injectedPeople
        ?.get()
        ?.country_specific?.economy.economy_chart_data.map((item) => ({
          y: Number(item.gdp),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const giniArr = this.injectedPeople
        ?.get()
        ?.country_specific?.economy.economy_chart_data.map((item) => ({
          y: Number(item.gni),
          x: new Date(Number(item.year), 0, 1).getTime(),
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
        ],
      } as Highcharts.Options;

      return temp;
    },
    ageChartComp() {
      const categories = this.injectedPeople
        ?.get()
        ?.country_specific.demography.population_pyramid.map(
          (item) => item.age,
        );

      const total =
        this.injectedPeople?.get()?.country_specific.demography
          .population_total;

      const male = this.injectedPeople
        ?.get()
        ?.country_specific.demography.population_pyramid.map(
          (item) => -(Number(item.male) / Number(total)) * 100,
        );

      const female = this.injectedPeople
        ?.get()
        ?.country_specific.demography.population_pyramid.map(
          (item) => (Number(item.female) / Number(total)) * 100,
        );

      const temp = {
        chart: {
          type: "bar",
          custom: {},
          height: "350",
          backgroundColor: "transparent",
        },
        title: {
          text: undefined,
        },

        xAxis: [
          {
            categories,
            reversed: false,
            labels: {
              enabled: false,
              step: 1,
            },
            accessibility: {
              description: "Age (male)",
            },
          },
          {
            // mirror axis on right side
            opposite: true,
            reversed: false,
            categories,
            linkedTo: 0,
            labels: {
              enabled: false,
              step: 1,
            },
            accessibility: {
              description: "Age (female)",
            },
          },
        ],
        yAxis: {
          title: {
            text: null,
          },
          labels: {
            format: "{abs value}%",
          },
          accessibility: {
            description: "Percentage population",
            rangeDescription: "Range: 0 to 5%",
          },
        },

        plotOptions: {
          series: {
            stacking: "normal",
            enableMouseTracking: false,
          },
        },

        tooltip: {
          format:
            "<b>{series.name}, age {point.category}</b><br/>" +
            "Population: {(abs point.y):.2f}%",
        },

        series: [
          {
            name: "Male",
            type: "bar",
            data: male,
            color: "#7D3E1F",
          },
          {
            name: "Female",
            type: "bar",
            data: female,
            color: "#FF925C",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    employmentDistributionChartComp() {
      const categories = [
        "Outside Labour Force",
        "Unemployed Graduates",
        "Employed Graduates",
      ];

      const outsideMale =
        this.injectedPeople?.get()?.country_specific?.employment
          .outside_labour_graduated_male;
      const unemployedMale =
        this.injectedPeople?.get()?.country_specific?.employment
          .unemployed_graduated_male;
      const employedMale =
        this.injectedPeople?.get()?.country_specific?.employment
          .employed_graduated_male;

      const outsideFemale =
        this.injectedPeople?.get()?.country_specific?.employment
          .outside_labour_graduated_female;
      const unemployedFemale =
        this.injectedPeople?.get()?.country_specific?.employment
          .unemployed_graduated_female;
      const employedFemale =
        this.injectedPeople?.get()?.country_specific?.employment
          .employed_graduated_female;

      const temp = {
        chart: {
          type: "bar",
          height: "350",
          backgroundColor: "transparent",
        },

        title: {
          text: undefined,
        },

        xAxis: {
          categories,
        },

        plotOptions: {
          series: {
            enableMouseTracking: false,
          },
        },

        series: [
          {
            name: "Male",
            data: [outsideMale, unemployedMale, employedMale],
            color: "#7D3E1F",
          },
          {
            name: "Female",
            data: [outsideFemale, unemployedFemale, employedFemale],
            color: "#FF925C",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    educationChartComp() {
      const facilitiesArr = this.injectedPeople
        ?.get()
        ?.country_specific?.education.education_chart_data.map((item) => ({
          y: Number(item.facilities),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const educatorArr = this.injectedPeople
        ?.get()
        ?.country_specific?.education.education_chart_data.map((item) => ({
          y: Number(item.educators),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const temp = {
        chart: {
          type: "area",
          height: "350",
          backgroundColor: "transparent",
        },

        title: {
          text: undefined,
        },

        xAxis: {
          type: "datetime",
        },

        plotOptions: {
          series: {
            marker: {
              enabled: false,
            },
            enableMouseTracking: false,
          },
        },

        series: [
          {
            name: "Facilities",
            color: "rgba(226, 203, 4, 1)",
            fillColor: {
              linearGradient: {
                x1: 0,
                y1: 0,
                x2: 0,
                y2: 1,
              },
              stops: [
                [0, "rgba(233, 243, 42, 0.62)"],
                [1, "rgba(233, 243, 42, 0)"],
              ],
            },
            data: facilitiesArr,
          },
          {
            name: "Educator",
            type: "area",
            color: "rgba(116, 105, 0, 1)",
            fillColor: {
              linearGradient: {
                x1: 0,
                y1: 0,
                x2: 0,
                y2: 1,
              },
              stops: [
                [0, "rgba(116, 105, 0, 1)"],
                [1, "rgba(255, 255, 255, 0)"],
              ],
            },
            data: educatorArr,
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    housingChartComp() {
      const temp = {
        chart: {
          height: "250",
          backgroundColor: "transparent",
          margin: 0,
        },

        title: {
          text: `Malaysian Housing<br>Distribution ${this.injectedPeople?.get()?.country_specific.hhs.latest_year}`,
          align: "center",
          verticalAlign: "middle",
          y: 60,
          style: {
            fontSize: "13.5px",
          },
        },

        plotOptions: {
          pie: {
            dataLabels: {
              enabled: true,
              distance: -50,
              style: {
                fontWeight: "bold",
                color: "white",
              },
            },
            startAngle: -90,
            endAngle: 90,
            center: ["50%", "100%"],
            size: "150%",
            enableMouseTracking: false,
          },
        },
        colors: this.housingColorArr,
        series: [
          {
            type: "pie",
            innerSize: "70%",
            data: this.injectedPeople
              ?.get()
              ?.country_specific.hhs.malaysian_housing_unit.map((item) => ({
                y: item.value,
                name: item.category,
              })),
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    waterComparisonChartComp() {
      const domesticArr = this.injectedPeople
        ?.get()
        ?.country_specific?.hhs.water_chart.map((item) => ({
          y: Number(item.domestic_water_consumption),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));
      const nonDomesticArr = this.injectedPeople
        ?.get()
        ?.country_specific?.hhs.water_chart.map((item) => ({
          y: Number(item.nondomestic_water_consumption),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));
      const suppliedArr = this.injectedPeople
        ?.get()
        ?.country_specific?.hhs.water_chart.map((item) => ({
          y: Number(item.water_supplied),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const temp = {
        chart: {
          type: "line",
          height: "350",
          backgroundColor: "transparent",
        },

        title: {
          text: undefined,
        },

        yAxis: {
          title: {
            text: "(million litres per day)",
          },
        },

        xAxis: {
          type: "datetime",
        },

        plotOptions: {
          line: {
            marker: {
              enabled: false,
            },
            enableMouseTracking: false,
          },
        },

        legend: {
          width: "100%",
          layout: "horizontal",
          itemStyle: {
            textOverflow: undefined,
            width: 140,
          },
        },

        series: [
          {
            name: "Domestic Water Consumption",
            color: "#73ACD4",
            data: domesticArr,
          },
          {
            name: "Non-Domestic Water Consumption",
            color: "#125E92",
            data: nonDomesticArr,
          },
          {
            name: "Production of Water Supplied",
            color: "#4591C5",
            data: suppliedArr,
            dashStyle: "Dash",
          },
        ],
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
                      .population_total,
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
              <span class="text-tertiary-600 fs-7 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography
                      .population_density,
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
              <span class="text-tertiary-600 fs-7 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific.demography
                      .number_of_households,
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
              <span class="text-tertiary-600 fs-7 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.demography
                      .population_growth,
                  ).toFixed(2)
                }}% /year
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 2 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-orange-primary-darker pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Pyramids Population Chart
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the full picture of demographic age (both sexes: Male/Female)
          in the jurisdiction, by the availability of age group within the
          statistics
        </p>
      </div>

      <!-- POPULATION CHART -->
      <div class="mb-4">
        <highchart :options="ageChartComp" />
      </div>

      <!-- SECTION 3 -->
      <div class="mb-4">
        <div class="row g-2">
          <div class="col-12">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100 align-items-center"
            >
              <span class="text-neutral-700 fs-7 fw-medium">
                Top 3 Industry
              </span>
              <div class="d-flex flex-row gap-2 align-items-center">
                <div
                  v-for="(item, index) in injectedPeople
                    ?.get()
                    ?.country_specific.employment.employment_industry.slice(
                      0,
                      3,
                    )"
                  :key="`highlight-people-malay-top-3-industry-${index}`"
                >
                  <img
                    :src="
                      industryMappingArr.find(
                        (itemArr) => itemArr.key === item.code,
                      )?.url
                    "
                    :alt="`${item.code}`"
                    width="35px"
                  />
                </div>
                <!-- <NbsIconDataAnalyzerPeopleCow
                  filled
                  style="width: auto; height: 35px"
                />
                <NbsIconDataAnalyzerPeoplePitchfork
                  filled
                  style="width: auto; height: 35px"
                />
                <NbsIconDataAnalyzerPeopleAxe
                  filled
                  style="width: auto; height: 35px"
                /> -->
              </div>
              <span class="text-neutral-700 fs-9 fw-medium">
                {{
                  injectedPeople?.get()?.country_specific.employment
                    .employment_industry[0]?.category
                }},
                {{
                  injectedPeople?.get()?.country_specific.employment
                    .employment_industry[1]?.category
                }},
                {{
                  injectedPeople?.get()?.country_specific.employment
                    .employment_industry[2]?.category
                }}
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
                      .unemployment_graduated_rate,
                  ).toFixed(2)
                }}%
              </span>
              <span class="text-neutral-700 fs-9 fw-medium">
                of community are unemployed graduated
              </span>
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 fs-9 fw-medium">
                Employment Rate
              </span>
              <span class="text-tertiary-700 fs-6 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.employment
                      .employment_graduated_rate,
                  ).toFixed(2)
                }}%
              </span>
              <span class="text-neutral-700 fs-9 fw-medium">
                of community are employed graduated
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 2 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-orange pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Distribution Category of Employment in Malaysia
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the distribution of occupation category over the years,
          disaggregated by age and sex
        </p>
      </div>

      <!-- EMPLOYMENT CHART -->
      <div class="mb-4">
        <highchart :options="employmentDistributionChartComp" />
      </div>

      <!-- SECTION 3 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-warning-500 pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Proportion of Facilities and Educator Availability
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          The educational level is expected to reflect the community's capacity
          related to their readiness for the implementation of the NBS project
        </p>
      </div>

      <!-- EMPLOYMENT CHART -->
      <div class="mb-4">
        <highchart :options="educationChartComp" />
      </div>

      <!-- SECTION 6 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Malaysia GDP per Capita, Net Income, and Gini Ratio (Current Prices)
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
                      RM
                      {{
                        numberThousandSeparator(
                          Number(
                            injectedPeople?.get()?.country_specific.economy
                              .household_income_gross_median,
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
                      RM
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
                      %/year
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 9 -->
      <div class="">
        <div class="row g-2">
          <div class="col-12 mt-0">
            <div
              class="d-flex flex-row border border-2 border-social-denim-blue rounded-3 p-3 h-100 justify-content-between align-items-center"
            >
              <div class="d-flex flex-column gap-3">
                <div>
                  <p class="text-social-royal-blue fs-2 fw-semibold lh-120">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific.health
                          .public_hospital,
                      )
                    }}
                  </p>
                  <p class="text-neutral-700 fs-7 fw-medium">
                    Public Hospital (government)
                  </p>
                </div>
                <div>
                  <p class="text-social-royal-blue fs-2 fw-semibold lh-120">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific.health
                          .private_hospital,
                      )
                    }}
                  </p>
                  <p class="text-neutral-700 fs-7 fw-medium">
                    Private Hospital
                  </p>
                </div>
              </div>
              <img
                src="@/assets/images/data-analyzer/people-hospital.png"
                alt="people hospital"
                height="120px"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- HOUSING CHART -->
      <div class="mb-4">
        <highchart :options="housingChartComp" />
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
                  ?.country_specific.hhs.malaysian_housing_unit.map(
                    (item) => item.category,
                  )"
                :key="`highlight-housing-category-${item}`"
                class="col-6"
              >
                <div class="d-flex flex-row gap-2 align-items-center p-3">
                  <div
                    class="rounded-1"
                    :style="{
                      height: '12px',
                      width: '12px',
                      'aspect-ratio': 1 / 1,
                      'background-color': housingColorArr[index],
                    }"
                  ></div>
                  <span class="text-neutral-800 fw-medium fs-9">
                    {{ item }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 11 -->
      <!-- <div class="d-flex flex-column gap-3 mb-3">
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
                  (itemArr) => itemArr.label === item.source,
                )?.url
              "
              :alt="`${item.source}`"
              width="60px"
            />
            <div>
              <p class="fw-semibold fs-9 text-neutral-700 mb-1">
                {{ item.source }}
              </p>
            </div>
          </div>
          <div class="rounded-3 p-2 bg-social-light-blue text-center">
            <span class="fw-medium fw-8 text-secondary-500"
              >{{ Number(item.percentage).toFixed(2) }}%</span
            >
          </div>
        </div>
      </div> -->

      <!-- SECTION 12 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-royal-blue pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Water Production vs Water Consumption in Malaysia
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the trendline of production water supplied vs consumption
          domestic & non-domestic within state over the years
        </p>
      </div>

      <!-- WATER COMPARISON CHART -->
      <div class="">
        <highchart :options="waterComparisonChartComp" />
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
            <p class="fw-semibold fs-8 mb-2">Water</p>
            <!-- <p class="fw-medium fs-9">
              The majority of wastewater disposal from bathrooms/kitchens goes
              to:
            </p> -->
          </div>

          <div class="rounded-3 bg-white row g-0 p-3">
            <div
              class="col-6 d-flex flex-column text-center justify-content-between gap-2 border-end border-2 border-secondary-400"
            >
              <span class="fw-medium fs-9 text-neutral-800">
                Clean Water Supply Production
              </span>
              <span class="fw-semibold fs-6 text-secondary-600">
                {{
                  numberThousandSeparator(
                    Number(
                      injectedPeople?.get()?.country_specific.hhs
                        .water_state_supply_production_perday,
                    ) * 1,
                  )
                }}
                <br />
                liter/day
              </span>
            </div>
            <div
              class="col-6 d-flex flex-column text-center justify-content-between gap-2"
            >
              <span class="fw-medium fs-9 text-neutral-800">
                Water Consumption
              </span>
              <span class="fw-semibold fs-6 text-secondary-600">
                {{
                  numberThousandSeparator(
                    Number(
                      injectedPeople?.get()?.country_specific.hhs
                        .water_state_consumption_domestic_perday,
                    ) *
                      1 +
                      Number(
                        injectedPeople?.get()?.country_specific.hhs
                          .water_state_consumption_nondomestic_perday,
                      ) *
                        1,
                  )
                }}
                <br />
                liter/day
              </span>
            </div>
          </div>
        </div>
      </div>

      <!--  -->
    </div>
  </section>
</template>
