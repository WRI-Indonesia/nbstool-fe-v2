<script lang="ts">
import { SeriesColumnOptions } from "highcharts";
import {
  peopleProvider,
  siteInformationProvider,
  TSiteInformationProvider,
  type TPeopleProvider,
} from "~/components/map/provider";
import type { PeopleMYDto } from "~/components/map/data-analyzer/3-current-condition/people";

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
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
  },
  setup() {
    const injectedPeople = inject<TPeopleProvider<PeopleMYDto>>(peopleProvider);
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

    const housingColorArr = [
      "#925719",
      "#C27422",
      "#F3912A",
      "#F5A755",
      "#FAD3AA",
      "#F8BD7F",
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

    return {
      injectedPeople,
      injectedSiteInformation,
      industryColorArr,
      waterSourceMappingArr,
      ageColorArr,
      housingColorArr,
      industryMappingArr,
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
          height: "270",
          marginTop: 5,
          backgroundColor: "transparent",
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
            // visible: false,
            opposite: true,
            title: {
              text: "Gini Ratio",
              style: {
                fontSize: "10px",
              },
            },
          },
          {
            // visible: false,
            opposite: true,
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
          xDateFormat: "%Y",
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
            type: "column",
            data: gpdArr,
            color: "#45C5B8",
          },
          {
            name: "Gini Ratio Line",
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

    industryOptionsComp() {
      // @ts-ignore Outdated type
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
              "" +
              numberThousandSeparator(this.y)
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
            // data: this.injectedPeople
            //   ?.get()
            //   ?.country_specific.economy.industries.map((item, index) => ({
            //     name: item.industry,
            //     y: item.value,
            //     // color: this.industryColorArr[index],
            //   })),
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
          // categories: this.injectedPeople
          //   ?.get()
          //   ?.country_specific?.water?.safe_source.map((item) => item.source),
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

        // series: this.injectedPeople
        //   ?.get()
        //   ?.country_specific.water.safe_source.map((item, index) => ({
        //     name: item.source,
        //     type: "column",
        //     data: [
        //       {
        //         x: index,
        //         y: Number(item.percentage),
        //       },
        //     ],
        //     color: this.waterSourceMappingArr[index],
        //   })),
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

    stuntingOptionsComp() {
      const temp = {
        chart: {
          type: "column",
          height: "240",
          marginTop: 5,
          backgroundColor: "transparent",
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
            pointWidth: 50,
            groupPadding: 0.5,
            // borderRadius: 0,
          },
        },
        series: [
          {
            name: "Stunting",
            type: "column",
            // data: [
            //   {
            //     x: 0,
            //     y: this.injectedPeople?.get()?.country_specific.health
            //       .stunting_pct,
            //   },
            // ],
            color: "#8797FF",
          },
          {
            name: "Wasting",
            type: "column",
            // data: [
            //   {
            //     x: 1,
            //     y: this.injectedPeople?.get()?.country_specific.health
            //       .wasting_pct,
            //   },
            // ],
            color: "#6E81FF",
          },
          {
            name: "Underweight",
            type: "column",
            // data: [
            //   {
            //     x: 2,
            //     y: this.injectedPeople?.get()?.country_specific.health
            //       .underweight_pct,
            //   },
            // ],
            color: "#4457D1",
          },
          {
            name: "Overweight",
            type: "column",
            // data: [
            //   {
            //     x: 3,
            //     y: this.injectedPeople?.get()?.country_specific.health
            //       .overweight_pct,
            //   },
            // ],
            color: "#33429E",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    //
    //
    employmentChartComp() {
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
          // labels: {
          //   formatter: function () {
          //     return "" + this.value + "%";
          //   },
          // },
        },
        xAxis: {
          // categories: this.injectedPeople
          //   ?.get()
          //   ?.country_specific?.water?.safe_source.map((item) => item.source),
          labels: {
            // style: {
            //   fontSize: "10px",
            // },
          },
        },
        // tooltip: {
        //   formatter: function () {
        //     return (
        //       "<b>" +
        //       this.series.name +
        //       "</b><br/>Percentage: " +
        //       "" +
        //       this.y +
        //       "%"
        //     );
        //   },
        // },

        // series: this.injectedPeople
        //   ?.get()
        //   ?.country_specific.water.safe_source.map((item, index) => ({
        //     name: item.source,
        //     type: "column",
        //     enableMouseTracking: false,
        //     data: [
        //       {
        //         x: index,
        //         y: Number(item.percentage),
        //       },
        //     ],
        //     color: this.waterSourceMappingArr[index],
        //   })),

        tooltip: {
          shared: true,
        },

        plotOptions: {
          // series: {
          //     pointStart: 2012
          // },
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
            data: [
              13234, 12729, 11533, 17798, 10398, 12811, 15483, 16196, 15060,
              13365, 13301,
            ],
            color: "#FF925C",
          },
          {
            name: "Underemployment",
            type: "area",
            data: [
              6686, 6536, 6389, 6384, 6251, 5719, 5611, 5040, 5079, 5088, 4988,
            ],
            color: "#C96432",
          },
          {
            name: "Employment",
            type: "area",
            data: [
              4812, 4872, 4961, 5001, 5070, 5035, 5045, 5004, 5015, 5076, 4935,
            ],
            color: "#7D3E1F",
          },
        ],

        // plotOptions: {
        //   column: {
        //     pointWidth: 20,
        //   },
        // },

        legend: {
          enabled: false,
        },
      } as Highcharts.Options;

      return temp;
    },
    //
    //
    ageChartComp() {
      const categories = this.injectedPeople
        ?.get()
        ?.country_specific?.demography?.population_pyramid?.map(
          (item) => item.age,
        );

      const total =
        this.injectedPeople?.get()?.country_specific?.demography
          ?.population_total;

      const male = this.injectedPeople
        ?.get()
        ?.country_specific?.demography?.population_pyramid?.map(
          (item) => -(Number(item.male) / Number(total)) * 100,
        );

      const female = this.injectedPeople
        ?.get()
        ?.country_specific?.demography?.population_pyramid?.map(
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
          ?.outside_labour_graduated_male;
      const unemployedMale =
        this.injectedPeople?.get()?.country_specific?.employment
          ?.unemployed_graduated_male;
      const employedMale =
        this.injectedPeople?.get()?.country_specific?.employment
          ?.employed_graduated_male;

      const outsideFemale =
        this.injectedPeople?.get()?.country_specific?.employment
          ?.outside_labour_graduated_female;
      const unemployedFemale =
        this.injectedPeople?.get()?.country_specific?.employment
          ?.unemployed_graduated_female;
      const employedFemale =
        this.injectedPeople?.get()?.country_specific?.employment
          ?.employed_graduated_female;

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
        ?.country_specific?.education?.education_chart_data?.map((item) => ({
          y: Number(item.facilities),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const educatorArr = this.injectedPeople
        ?.get()
        ?.country_specific?.education?.education_chart_data?.map((item) => ({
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
          },
        },

        tooltip: {
          shared: true,
          xDateFormat: "%Y",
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
          text: `Malaysian Housing<br>Distribution ${this.injectedPeople?.get()?.country_specific?.hhs?.latest_year}`,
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
          },
        },
        colors: this.housingColorArr,
        series: [
          {
            type: "pie",
            innerSize: "70%",
            name: "Houses",
            data: this.injectedPeople
              ?.get()
              ?.country_specific?.hhs?.malaysian_housing_unit?.map((item) => ({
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
        ?.country_specific?.hhs?.water_chart?.map((item) => ({
          y: Number(item.domestic_water_consumption),
          x: Number(item.year),
        }));
      const nonDomesticArr = this.injectedPeople
        ?.get()
        ?.country_specific?.hhs?.water_chart?.map((item) => ({
          y: Number(item.nondomestic_water_consumption),
          x: Number(item.year),
        }));
      const suppliedArr = this.injectedPeople
        ?.get()
        ?.country_specific?.hhs?.water_chart?.map((item) => ({
          y: Number(item.water_supplied),
          x: Number(item.year),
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

        tooltip: {
          shared: true,
          xDateFormat: "%Y",
        },

        yAxis: {
          title: {
            text: "(million litres per day)",
          },
        },

        plotOptions: {
          line: {
            marker: {
              enabled: false,
            },
          },
        },

        legend: {
          // width: "100%",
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
          <!-- [name of district/city] -->
          {{ injectedPeople?.get()?.country_specific?.location?.district }}
          District/City of
          <!-- [name of province] -->
          {{ injectedPeople?.get()?.country_specific?.location?.province }}
          Province. It has a population of
          <!-- [X of people] -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.demography
                ?.population_total,
            )
          }}
          people, with
          <!-- [x total number of households] -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.demography
                ?.number_of_households,
            )
          }}
          households potentially impacted by the project. The population density
          is
          <!-- [X people/sq km indensity] -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.demography
                ?.population_density,
            )
          }}
          per sq km in density, with a population growth rate of
          <!-- [X] -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.demography
                ?.population_growth,
            ).toFixed(2)
          }}% per year.
        </p>
        <!--  -->
        <div class="row g-2">
          <div class="col-3">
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
          <div class="col-3">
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
          <div class="col-3">
            <div
              class="d-flex flex-column align-items-center border border-1 border-orange-primary rounded-3 py-3 px-1 text-center gap-2 h-100"
            >
              <NbsIconDataAnalyzerPeopleProjectImpact
                filled
                style="width: 40px; height: 40px"
              />
              <span class="text-neutral-800 fs-7 fw-medium"
                >Project Impact</span
              >
              <span class="text-tertiary-600 fs-5 fw-semibold">
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.demography
                      ?.number_of_households,
                  )
                }}
                <br />
                Households</span
              >
            </div>
          </div>
          <div class="col-3">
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
                      ?.population_growth,
                  ).toFixed(2)
                }}
                % <br />/year</span
              >
            </div>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-orange-primary-darker pl-2 mb-3"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Malaysia Population Pyramid (by Age Group and Gender)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing the full picture of demographic age (both sexes:
            Male/Female) in the jurisdiction, by the availability of age group
            within the statistics
          </p>
        </div>
        <!-- POPULATION CHART -->
        <div class="">
          <highchart :options="ageChartComp" />
        </div>
        <!--  -->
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
          The graduates unemployment rate in
          <!-- [name of district/city] -->
          {{ injectedPeople?.get()?.country_specific?.location?.district }}
          District/City is
          <!-- [X] -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.employment
                ?.unemployment_graduated_rate,
            ).toFixed(2)
          }}% with a total of
          <!-- [X] -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.employment
                ?.unemployment_total,
            )
          }}
          unemployed. Majority of people in
          <!-- [name of district/city] -->
          {{ injectedPeople?.get()?.country_specific?.location?.district }}
          District/City work in the
          <!-- [industry] -->
          {{
            injectedPeople?.get()?.country_specific?.employment
              ?.employment_industry?.[0]?.category
          }}
          sector, the
          <!-- [industry] -->
          {{
            injectedPeople?.get()?.country_specific?.employment
              ?.employment_industry?.[1]?.category
          }}
          sector, and the
          <!-- [industry] -->
          {{
            injectedPeople?.get()?.country_specific?.employment
              ?.employment_industry?.[2]?.category
          }}
          sector. The graduates unemployment rate, and employed rate are
          <!-- [X] -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.employment
                ?.unemployment_graduated_rate,
            )?.toFixed(2)
          }}%, and
          <!-- [X] -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.employment
                ?.employment_graduated_rate,
            )?.toFixed(2)
          }}%, respectively as of
          <!-- [latest_year] -->
          {{ injectedPeople?.get()?.country_specific?.employment?.latest_year }}
          .
        </p>
        <!--  -->
        <div class="row g-2">
          <div class="col-3">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 text-center fs-7 fw-medium">
                Unemployment Rate
              </span>
              <span class="text-tertiary-600 text-center fs-4 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.unemployment_graduated_rate,
                  ).toFixed(2)
                }}%
              </span>
              <span class="text-neutral-700 text-center fw-medium fs-8">
                of community are unemployed graduated
              </span>
            </div>
          </div>
          <div class="col-3">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 text-center fs-7 fw-medium">
                Employment Rate
              </span>
              <span class="text-tertiary-600 text-center fs-4 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.employment_graduated_rate,
                  ).toFixed(2)
                }}%
              </span>
              <span class="text-neutral-700 text-center fw-medium fs-8">
                of community are employed graduated
              </span>
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column align-items-center justify-content-around border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 text-center fs-7 fw-medium">
                Top 3 Industry
              </span>
              <div class="d-flex flex-row gap-2 align-items-center">
                <div
                  v-for="(item, index) in injectedPeople
                    ?.get()
                    ?.country_specific?.employment?.employment_industry?.slice(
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
                    width="50px"
                  />
                </div>
              </div>
              <span class="text-neutral-700 text-center fs-8 fw-medium">
                {{
                  injectedPeople?.get()?.country_specific?.employment
                    ?.employment_industry?.[0]?.category
                }},
                {{
                  injectedPeople?.get()?.country_specific?.employment
                    ?.employment_industry?.[1]?.category
                }},
                {{
                  injectedPeople?.get()?.country_specific?.employment
                    ?.employment_industry?.[2]?.category
                }}
              </span>
            </div>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-orange-primary-darker pl-2 mb-3"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Malaysia Employment Distribution by Category (by Age, Gender, and
            Occupation)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing the distribution of occupation category over the years,
            disaggregated by age and sex
          </p>
        </div>
        <!--  -->

        <!-- EMPLOYMENT CHART -->
        <div class="mb-2">
          <highchart :options="employmentDistributionChartComp" />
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
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-warning-500 pl-2 mt-2 mb-5"
      >
        <p class="fs-7 fw-semibold text-black mb-1 lh-150">
          Malaysia Proportion of Facilities and Educator Availability (by
          Percentage, Monthly Trend)
        </p>
        <p class="fs-8 fw-medium text-text-light-base-second lh-145">
          The educational level is expected to reflect the community's capacity
          related to their readiness for the implementation of the NBS project
        </p>
      </div>
      <!--  -->
      <!-- EDUCATION CHART -->
      <div class="">
        <highchart :options="educationChartComp" />
      </div>
      <!--  -->
      <span class="text-neutral-800 fw-medium fs-7">
        Within the nearest district/city of
        <!-- [name of district/city] -->
        {{ injectedPeople?.get()?.country_specific?.location?.district }}
        ,
        <!-- [x of people] -->
        {{
          numberThousandSeparator(
            injectedPeople?.get()?.country_specific?.employment
              ?.employed_graduated,
          )
        }}
        have employed graduated,
        <!-- [x of people] -->
        {{
          numberThousandSeparator(
            injectedPeople?.get()?.country_specific?.employment
              ?.unemployed_graduated,
          )
        }}
        unemployed graduate, while
        <!-- [x of people] -->
        {{
          numberThousandSeparator(
            Number(
              injectedPeople?.get()?.country_specific?.employment
                ?.outside_labour_graduated_female,
            ) +
              Number(
                injectedPeople?.get()?.country_specific?.employment
                  ?.outside_labour_graduated_male,
              ),
          )
        }}
        outside labour force as of
        <!-- [latest_year] -->
        {{ injectedPeople?.get()?.country_specific?.employment?.latest_year }}.
      </span>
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
        <div class="row g-2">
          <div class="col-8">
            <div
              class="text-neutral-800 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
            >
              <p>
                The median of monthly household gross income in
                <!-- [province] -->
                {{
                  injectedPeople?.get()?.country_specific?.location?.province
                }}
                is

                <!-- [RM] -->
                RM
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.household_income_gross_median,
                  )
                }}
                as of
                <!-- [latest_year] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy?.latest_year
                }}. In
                <!-- [latest_year] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy?.latest_year
                }}, the GDP at current prices for the
                <!-- [name_of_province] -->
                {{
                  injectedPeople?.get()?.country_specific?.location?.province
                }}
                was
                <!-- [RM] -->
                RM
                {{
                  injectedPeople?.get()?.country_specific?.economy?.gdp_current
                }}, with a GDP per capita of
                <!-- [RM] -->
                RM
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.gdp_per_capita,
                  )
                }}. The GDP growth rate was approximately
                <!-- [RM] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.gdp_growth,
                  ).toFixed(2)
                }}%. The top three contributing industries to the GDP at
                constant prices in
                <!-- [latest_year] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy?.latest_year
                }}
                are
                <!-- [industry_1] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy
                    ?.gdp_industry[0]?.category
                }}
                at
                <!-- [RM] -->
                RM
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.gdp_industry[0]?.value,
                  )
                }}
                ,
                <!-- [industry_2] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy
                    ?.gdp_industry[1]?.category
                }}
                at
                <!-- [RM] -->
                RM
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.gdp_industry[1]?.value,
                  )
                }}
                , and
                <!-- [industry_3] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy
                    ?.gdp_industry[2]?.category
                }}
                at
                <!-- [RM] -->
                RM
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.gdp_industry[2]?.value,
                  )
                }}
                out of a total

                <!-- [total_industry] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.gdp_industry.length,
                  )
                }}
                industries.
              </p>
              <p>
                Furthermore, economic indicators for
                <!-- [province] -->
                {{
                  injectedPeople?.get()?.country_specific?.location?.province
                }}
                reveal a Gini ratio of
                <!-- [X] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy
                    ?.gini_ratio_pct
                }}%, indicating income inequality, while the Consumer Price
                Index (CPI) for
                <!-- [year] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy?.latest_year
                }}
                is
                <!-- [RM] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy?.cpi_index
                }}, showing the level of inflation. The relative poverty
                incidence in
                <!-- [name_of_region] -->
                {{
                  injectedPeople?.get()?.country_specific?.location?.province
                }}
                is about
                <!-- [X] -->
                {{
                  injectedPeople?.get()?.country_specific?.economy
                    ?.relative_poverty_incidence
                }}%, providing context for income distribution and economic
                well-being in the region.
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
                          RM
                          {{
                            numberThousandSeparator(
                              injectedPeople?.get()?.country_specific?.economy
                                ?.household_income_gross_median,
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
                          RM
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
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mt-2 mb-2"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Malaysia GDP per Capita, Net Income, and Gini Ratio (Current Prices,
            1950–2020)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            To assess economic distribution, comparing the GDP per capita with
            the poverty line, average net income and gini ratio, offering
            insight into the distribution of income relative to the average.
          </p>
        </div>
        <!--  -->
        <div class="">
          <highchart :options="economicOptionsComp" />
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
        <div class="row g-3">
          <div class="col-6">
            <p class="fs-7 fw-medium text-neutral-800 lh-150">
              There are
              <!-- [H] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.health
                    ?.public_hospital,
                ) +
                Number(
                  injectedPeople?.get()?.country_specific?.health
                    ?.private_hospital,
                )
              }}
              health facilities, including pharmacies, dentists, hospitals,
              midwives, doctors, clinics. The number of private and government
              hospitals in this
              <!-- [name_of province] -->
              {{ injectedPeople?.get()?.country_specific?.location?.province }}
              is
              <!-- [X] -->
              {{
                injectedPeople?.get()?.country_specific?.health
                  ?.private_hospital
              }}
              and
              <!-- [Z] -->
              {{
                injectedPeople?.get()?.country_specific?.health?.public_hospital
              }}
              , respectively.
            </p>
            <br />
            <p class="fs-7 fw-medium text-neutral-800 lh-150">
              Additionally, the prevalence of obesity among adults in

              <!-- [name_of_province] -->
              {{ injectedPeople?.get()?.country_specific?.location?.province }}
              was
              <!-- [X] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.health?.obesity_pct,
                )?.toFixed(2)
              }}% as of
              <!-- [last year] -->
              {{
                injectedPeople?.get()?.country_specific?.health?.latest_year
              }}. Meanwhile, in

              <!-- [last_year/the same year] -->
              {{
                injectedPeople?.get()?.country_specific?.health
                  ?.child_underweight_year
              }}, the prevalence of underweight children under 5 years old
              reached
              <!-- [X] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.health
                    ?.child_underweight_pct,
                )?.toFixed(2)
              }}%, while stunting affected
              <!-- [X] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.health
                    ?.child_stunting_pct,
                )?.toFixed(2)
              }}% of children in
              <!-- [state/country] -->
              {{ injectedPeople?.get()?.country_specific?.location?.country }}
              as of
              <!-- [last_year] -->
              {{
                injectedPeople?.get()?.country_specific?.health
                  ?.child_stunting_year
              }}.
            </p>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-row border border-2 border-social-denim-blue rounded-3 p-3 justify-content-between align-items-center"
            >
              <div class="d-flex flex-column gap-3">
                <div>
                  <p class="text-social-royal-blue fs-2 fw-semibold lh-120">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.health
                          ?.public_hospital,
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
                        injectedPeople?.get()?.country_specific?.health
                          ?.private_hospital,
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
        <!--  -->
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
                      ?.country_specific?.hhs?.malaysian_housing_unit?.map(
                        (item) => item.category,
                      )"
                    :key="`detail-housing-category-${item}`"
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
          <div class="col-6">
            <div class="d-flex flex-column gap-2">
              <p class="text-black fs-7 fw-semibold">Household</p>
              <p class="text-neutral-800 fs-7 fw-medium">
                In
                <!-- [latest_year] -->
                {{ injectedPeople?.get()?.country_specific?.hhs?.latest_year }},
                the housing landscape in
                <!-- [name of state] -->
                {{ injectedPeople?.get()?.country_specific?.location?.country }}

                consisted of
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.malaysian_housing_unit[1]?.value,
                  )
                }}
                detached houses,
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.malaysian_housing_unit[3]?.value,
                  )
                }}
                semi-detached houses,
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.malaysian_housing_unit[4]?.value,
                  )
                }}

                terrace houses,
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.malaysian_housing_unit[5]?.value,
                  )
                }}
                townhouses,
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.malaysian_housing_unit[0]?.value,
                  )
                }}
                cluster houses, and
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.malaysian_housing_unit[2]?.value,
                  )
                }}

                low-cost houses. Regarding infrastructure,
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.sanitary_latrines_pct,
                  )?.toFixed(2)
                }}% of houses in

                <!-- [name_of_state] -->
                {{ injectedPeople?.get()?.country_specific?.location?.country }}
                were equipped with sanitary latrines, while
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.clean_water_supply_pct,
                  )?.toFixed(2)
                }}% had access to a clean water supply, and
                <!-- [X] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs?.drinking_pct,
                  )?.toFixed(2)
                }}% of the population used safely managed drinking water
                services.
              </p>

              <div class="">
                <highchart :options="housingChartComp" />
              </div>
            </div>
          </div>
        </div>

        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-secondary-600 pl-2 mt-2 mb-2"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Malaysia Water Production vs Water Consumption (Domestic and
            Non-Domestic, 1950–2020)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing the trendline of production water supplied vs consumption
            domestic & non-domestic within state over the years
          </p>
        </div>
        <div class="">
          <highchart :options="waterComparisonChartComp" />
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
            <p class="fw-semibold fs-6 mb-3">Water</p>
          </div>
          <div class="row g-3">
            <div class="col-5">
              <p class="fw-medium fs-8">
                The state’s water supply system produced
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.water_state_consumption_domestic_perday,
                  )
                }}
                million litres per day, with domestic water consumption
                accounting for
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.water_state_consumption_nondomestic_perday,
                  )
                }}
                million litres per day and non-domestic consumption at
                <!-- [X] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.water_state_supply_production_perday,
                  )
                }}
                million litres per day as of
                <!-- [latest_year] -->
                {{ injectedPeople?.get()?.country_specific?.hhs?.latest_year }}.
              </p>
            </div>
            <div class="col-7">
              <div class="rounded-3 bg-white row g-0 p-3">
                <div
                  class="col-6 d-flex flex-column text-center justify-content-between gap-3 border-end border-2 border-secondary-400"
                >
                  <span class="fw-medium fs-7 text-neutral-800">
                    Clean Water Supply Production
                  </span>
                  <span class="fw-semibold fs-5 text-secondary-600">
                    {{
                      numberThousandSeparator(
                        Number(
                          injectedPeople?.get()?.country_specific?.hhs
                            ?.water_state_supply_production_perday,
                        ) * 1,
                      )
                    }}
                    liter/day
                  </span>
                  <!-- <div class="">
              </div> -->
                </div>
                <div
                  class="col-6 d-flex flex-column text-center justify-content-between gap-3"
                >
                  <span class="fw-medium fs-7 text-neutral-800">
                    Water Consumption
                  </span>
                  <span class="fw-semibold fs-5 text-secondary-600">
                    {{
                      numberThousandSeparator(
                        Number(
                          injectedPeople?.get()?.country_specific?.hhs
                            ?.water_state_consumption_domestic_perday,
                        ) *
                          1 +
                          Number(
                            injectedPeople?.get()?.country_specific?.hhs
                              ?.water_state_consumption_nondomestic_perday,
                          ) *
                            1,
                      )
                    }}
                    liter/day
                  </span>
                  <!-- <div class="">
              </div> -->
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!--  -->

    <section class="pb-4" :class="isModal ? 'px-4' : ''">
      <div class="position-relative overflow-hidden" sty>
        <div class="position-absolute bg-neutral-100 top-0 z-1">
          <div class="d-flex flex-row justify-content-between">
            <img
              src="@/assets/images/data-analyzer/people-bg-rfp-left.png"
              alt="people bg rfp left"
              height="300px"
            />
            <img
              src="@/assets/images/data-analyzer/people-bg-rfp-right.png"
              alt="people bg rfp right"
              height="300px"
            />
          </div>
        </div>
        <div class="position-relative z-2">
          <div class="row" style="min-height: 300px">
            <div class="col-1"></div>
            <div class="col-10">
              <div class="d-flex flex-row align-items-center gap-2 mb-2 p-2">
                <span class="fw-semibold fs-6 text-neutral-1000">
                  Permanent Reserved Forests
                </span>
                <Icon
                  name="mdi:warning-circle-outline"
                  filled
                  style="height: 23px; width: 23px"
                />
              </div>
              <div class="row">
                <div class="col-8">
                  <div
                    class="p-2 rounded-2"
                    style="background-color: rgba(247, 249, 252, 0.5)"
                  >
                    <span class="text-neutral-800 fw-medium fs-8">
                      Malaysia's permanent reserve forests are managed and
                      classified under four broad categories, namely, production
                      forest, protection forest, research and education forest,
                      and Amenity forest. In
                      <!-- [province] -->
                      {{
                        injectedPeople?.get()?.country_specific?.location
                          ?.province
                      }}, Permanent Reserved Forests (PRFs) cover
                      <!-- [X] -->
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific?.land_use
                            ?.reserved_forests_area,
                        )
                      }}
                      hectares as of
                      <!-- [last_year] -->
                      {{
                        injectedPeople?.get()?.country_specific?.land_use
                          ?.latest_year
                      }}.
                    </span>
                  </div>
                </div>
                <div class="col-4">
                  <div
                    class="p-3 bg-white rounded-2 border border-1 border-primary-100"
                  >
                    <div class="d-flex flex-column gap-3">
                      <span class="text-center text-neutral-700 fw-medium fs-7">
                        Total PRFs Area in
                        {{
                          injectedPeople?.get()?.country_specific?.location
                            ?.province
                        }}
                        (2023)
                      </span>
                      <span
                        class="text-center text-primary-700 fs-6 fw-semibold"
                      >
                        {{
                          numberThousandSeparator(
                            injectedPeople?.get()?.country_specific?.land_use
                              ?.reserved_forests_area,
                          )
                        }}
                        ha
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-1"></div>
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
