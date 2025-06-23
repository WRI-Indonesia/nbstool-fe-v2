<script lang="ts">
import Highcharts, { SeriesColumnOptions } from "highcharts";
// import {
//   peopleProvider,
//   type TPeopleProvider,
// } from "~/components/map/provider";

import { PeopleTHDto } from "..";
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

const NUMBER_OF_INDUSTRY = 5;

export default defineNuxtComponent({
  setup() {
    // @ts-ignore
    Highcharts.Templating.helpers.abs = (value) => Math.abs(value);

    const config = useRuntimeConfig();
    const injectedPeople = inject<TPeopleProvider<PeopleTHDto>>(peopleProvider);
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
            // name: "Registrations",
            colorByPoint: true,
            innerSize: "75%",
            size: "100%",
            enableMouseTracking: false,
            data: this.injectedPeople
              ?.get()
              ?.country_specific.economy.gpp_sector.slice(0, NUMBER_OF_INDUSTRY)
              .map((item, index) => ({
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
          // {
          //   name: "Stunting",
          //   type: "column",
          //   enableMouseTracking: false,
          //   data: [
          //     {
          //       x: 0,
          //       y: this.injectedPeople?.get()?.country_specific.health
          //         .stunting_pct,
          //     },
          //   ],
          //   color: "#8797FF",
          // },
          // {
          //   name: "Wasting",
          //   type: "column",
          //   enableMouseTracking: false,
          //   data: [
          //     {
          //       x: 1,
          //       y: this.injectedPeople?.get()?.country_specific.health
          //         .wasting_pct,
          //     },
          //   ],
          //   color: "#6E81FF",
          // },
          // {
          //   name: "Underweight",
          //   type: "column",
          //   enableMouseTracking: false,
          //   data: [
          //     {
          //       x: 2,
          //       y: this.injectedPeople?.get()?.country_specific.health
          //         .underweight_pct,
          //     },
          //   ],
          //   color: "#4457D1",
          // },
          // {
          //   name: "Overweight",
          //   type: "column",
          //   enableMouseTracking: false,
          //   data: [
          //     {
          //       x: 3,
          //       y: this.injectedPeople?.get()?.country_specific.health
          //         .overweight_pct,
          //     },
          //   ],
          //   color: "#33429E",
          // },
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
        // xAxis: {
        //   categories: this.injectedPeople
        //     ?.get()
        //     ?.country_specific?.water?.safe_source.map((item) => item.source),
        //   labels: {
        //     style: {
        //       fontSize: "10px",
        //     },
        //   },
        // },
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
        //     enableMouseTracking: false,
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
    //
    ageChartComp() {
      const categories = this.injectedPeople
        ?.get()
        ?.country_specific.demography.population_pyramid.map(
          (item) => item.age_group,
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
          formatter: function () {
            return (
              `<b>${this.series.name}, age ${this.point.category}</b><br/>` +
              `Population: ${Math.abs(Number(this.point.y)).toFixed(2)}%`
            );
          },
        },

        series: [
          {
            name: "Male",
            type: "bar",
            data: male,
          },
          {
            name: "Female",
            type: "bar",
            data: female,
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    employmentChartComp() {
      const employment = this.injectedPeople
        ?.get()
        ?.country_specific.employment.employment_trend_chart.map(
          (item) => item.employment,
        );
      const unemployment = this.injectedPeople
        ?.get()
        ?.country_specific.employment.employment_trend_chart.map(
          (item) => item.unemployment,
        );
      const year = this.injectedPeople
        ?.get()
        ?.country_specific.employment.employment_trend_chart.map(
          (item) => item.year,
        );

      const temp = {
        chart: {
          height: "350px",
          backgroundColor: "transparent",
          type: "column",
          // marginLeft: 0,
          // marginRigt: 0,
        },

        title: {
          text: undefined,
        },

        tooltip: {
          shared: true,
          valueSuffix: "%",
        },

        legend: {
          width: "100%",
          layout: "horizontal",
          itemStyle: {
            textOverflow: undefined,
            width: 120,
          },
        },

        plotOptions: {
          column: {
            stacking: "normal",
          },
          series: {
            pointStart: year?.[0],
            enableMouseTracking: false,
          },
        },

        yAxis: {
          title: undefined,
          labels: {
            format: "{value}%",
          },
          ceiling: 100,
        },

        series: [
          {
            name: "Employment Rate",
            type: "column",
            data: employment,
            stack: "Stack1",
            color: "#FF925C",
          },
          {
            name: "Unemployment Rate",
            type: "column",
            data: unemployment,
            stack: "Stack1",
            color: "#C96432",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    literacyChartComp() {
      const temp = {
        chart: {
          height: "350px",
          backgroundColor: "transparent",
          type: "line",
          // marginLeft: 0,
          // marginRigt: 0,
        },

        title: {
          text: undefined,
        },

        tooltip: {
          shared: true,
        },

        plotOptions: {
          line: {
            marker: {
              enabled: false,
            },
          },
        },

        yAxis: {
          max: 100,
          title: { text: undefined },
        },

        series: [
          {
            name: "Male",
            data: [17, 43, 8, 61, 29, 54],
            color: "#746900",
            // dataLabels: {
            //   enabled: true,
            //   style: {
            //     backgroundColor: "#746900",
            //   },
            // },
            dataLabels: {
              enabled: true,
              formatter: function () {
                const seriesPoints = this.series.points;
                if (
                  this.point.index === seriesPoints.length - 1 ||
                  this.point.index === 0
                ) {
                  return `Male: ${this.y}`;
                }
              },
              backgroundColor: "#746900",
              borderRadius: 4,
              style: {
                textOutline: "none",
              },
            },
            type: "line",
          },
          {
            name: "Female",
            data: [35, 12, 67, 3, 50, 91],
            color: "#E2CB04",
            type: "line",
            dataLabels: {
              enabled: true,
              formatter: function () {
                const seriesPoints = this.series.points;
                if (
                  this.point.index === seriesPoints.length - 1 ||
                  this.point.index === 0
                ) {
                  return `Female: ${this.y}`;
                }
              },
              backgroundColor: "#E2CB04",
              borderRadius: 4,
              style: {
                textOutline: "none",
                color: "#000000",
              },
            },
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    distributionGDPChartComp() {
      const temp = {
        chart: {
          height: "350px",
          backgroundColor: "transparent",
          type: "area",
          // marginLeft: 0,
          // marginRigt: 0,
        },

        title: {
          text: undefined,
        },

        tooltip: {
          shared: true,
        },

        legend: {
          width: "100%",
          layout: "horizontal",
          itemStyle: {
            textOverflow: undefined,
            width: 120,
          },
        },

        plotOptions: {
          area: {
            stacking: "normal",
            marker: {
              enabled: false,
            },
          },
        },

        yAxis: {
          title: undefined,
          max: 100,
        },

        series: [
          {
            name: "Accommodation and food service activities",
            type: "area",
            data: [7, 21, 12, 11, 19],
            color: "#DAEDE9",
          },
          {
            name: "Administrative and support service activities",
            type: "area",
            data: [16, 3, 25, 28, 13],
            color: "#73D4CA",
          },
          {
            name: "Agriculture, Agriculture, forestry and fishing",
            type: "area",
            data: [34, 29, 19, 17, 22],
            color: "#A2E2DC",
          },
          {
            name: "Arts, entertainment and recreation",
            type: "area",
            data: [18, 15, 17, 23, 30],
            color: "#45C5B8",
          },
          {
            name: "Construction",
            type: "area",
            data: [25, 32, 27, 21, 16],
            color: "#129285",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    disabilityChartComp() {
      const categories = this.injectedPeople
        ?.get()
        ?.country_specific.health.disability_by_type_and_gender.map(
          (item) => item.category,
        );

      const male = this.injectedPeople
        ?.get()
        ?.country_specific.health.disability_by_type_and_gender.map(
          (item) => item.Male,
        );
      const female = this.injectedPeople
        ?.get()
        ?.country_specific.health.disability_by_type_and_gender.map(
          (item) => item.Female,
        );

      const temp = {
        chart: {
          height: "350px",
          backgroundColor: "transparent",
          type: "column",
          // marginLeft: 0,
          // marginRigt: 0,
        },

        title: {
          text: undefined,
        },

        tooltip: {
          shared: true,
        },

        legend: {
          // width: "100%",
          layout: "horizontal",
          itemStyle: {
            textOverflow: undefined,
            width: 120,
          },
        },

        plotOptions: {
          column: {
            stacking: "normal",
            enableMouseTracking: false,
          },
        },

        yAxis: {
          title: "People (in Million)",
        },

        xAxis: {
          categories,
          labels: {
            style: {
              // whiteSpace: "nowrap",
              // textOverflow: undefined,
              width: 120,
              fontSize: "10px",
            },
          },
        },

        series: [
          {
            name: "Men",
            type: "column",
            data: male,
            stack: "Stack1",
            color: "#ADB8FF",
          },
          {
            name: "Women",
            type: "column",
            data: female,
            stack: "Stack1",
            color: "#6E81FF",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    malnutritionChartComp() {
      const categories = Object.keys(
        this.injectedPeople?.get()?.country_specific.health.malnutrition_data
          .malnutrition_chart || {},
      );

      const colorArr = ["#ADB8FF", "#6E81FF", "#33429E"];

      const stuntArr = Object.values(
        this.injectedPeople?.get()?.country_specific.health.malnutrition_data
          .malnutrition_chart || {},
      ).map((item) => item.stunting);

      const obesityArr = Object.values(
        this.injectedPeople?.get()?.country_specific.health.malnutrition_data
          .malnutrition_chart || {},
      ).map((item) => item.obesity);

      const thinArr = Object.values(
        this.injectedPeople?.get()?.country_specific.health.malnutrition_data
          .malnutrition_chart || {},
      ).map((item) => item.thinness);

      const temp = {
        chart: {
          height: "350px",
          backgroundColor: "transparent",
          type: "column",
          // marginLeft: 0,
          // marginRigt: 0,
        },

        title: {
          text: undefined,
        },

        tooltip: {
          shared: true,
        },

        legend: {
          layout: "horizontal",
          itemStyle: {
            textOverflow: undefined,
            width: 120,
          },
        },

        plotOptions: {
          series: {
            enableMouseTracking: false,
          },
        },

        colors: colorArr,

        xAxis: {
          categories,
        },

        yAxis: {
          title: "Prevalence in Percentage",
        },

        series: [
          {
            name: "Stunting",
            type: "column",
            data: stuntArr,
          },
          {
            name: "Obesity",
            type: "column",
            data: obesityArr,
          },
          {
            name: "Wasting",
            type: "column",
            data: thinArr,
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    economicOptionsComp() {
      const income = this.injectedPeople
        ?.get()
        ?.country_specific?.economy.expenditure_chart.map((item) => ({
          y: Number(item.avg_monthly_income),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const expend = this.injectedPeople
        ?.get()
        ?.country_specific?.economy.expenditure_chart.map((item) => ({
          y: Number(item.avg_household_expenditure),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const poverty = this.injectedPeople
        ?.get()
        ?.country_specific?.economy.expenditure_chart.map((item, index) => ({
          y: Number(item.poverty_expenditure),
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
            labels: {
              format: "{value} Baht",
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
          valueSuffix: " Baht",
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

        plotOptions: {
          series: {
            stacking: "normal",
            marker: {
              enabled: false,
            },
          },
        },

        series: [
          {
            name: "Average of monthly income",
            type: "column",
            data: income,
            stack: "stack",
            color: "#A2E2DC",
          },
          {
            name: "Monthly household expenditure",
            type: "column",
            data: expend,
            stack: "stack",
            // tooltip: {
            //   pointFormatter: function () {
            //     return `${this.y}`;
            //   },
            // },
            color: "#129285",
          },
          {
            name: "Poverty-line expenditure",
            type: "line",
            data: poverty,
            stack: "stack",
            // tooltip: {
            //   valueSuffix: "%",
            // },
            color: "#45C5B8",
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
                      .migrants_in,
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
                      .population_houses,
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
                      .migrants_out,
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
                      ?.population_density_per_sq_km,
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
                        .migrants_in,
                    ) -
                      Number(
                        injectedPeople?.get()?.country_specific.demography
                          .migrants_out,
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
        <!-- WIP DATA SEDIKIT -->
        <highchart :options="ageChartComp" />
      </div>

      <!-- SECTION 3 -->
      <div class="mb-4">
        <div class="row g-2">
          <div class="col-6">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 fs-9 fw-medium">
                Total unemployed men
              </span>
              <span class="text-tertiary-700 fs-6 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.employment
                      .unemployed_male_total_pct,
                  ).toFixed(2)
                }}%
              </span>
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 fs-9 fw-medium">
                Total unemployed women
              </span>
              <span class="text-tertiary-700 fs-6 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific.employment
                      .unemployed_female_total_pct,
                  ).toFixed(2)
                }}%
              </span>
            </div>
          </div>
          <div class="col-12">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-2"
            >
              <span class="text-neutral-700 fs-9 fw-medium">
                Majority of employment sector
              </span>
              <div>
                <span class="text-tertiary-700 fs-7 fw-medium">
                  {{
                    injectedPeople?.get()?.country_specific.employment
                      .employed_sector_category
                  }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 2 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-orange pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Employment chart in Thailand 2024
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the full picture of employment status in the jurisdiction, by
          the availability of annual rate
        </p>
      </div>

      <!-- EMPLOYMENT CHART -->
      <div class="">
        <highchart :options="employmentChartComp" />
      </div>

      <!-- SECTION 3 -->
      <div class="mb-3">
        <div class="col-12">
          <div
            class="border border-1 border-orange-primary rounded-3 p-3 gap-1 h-100"
          >
            <p class="fw-medium fs-9 text-neutral-800 mb-2">
              Top 3 Most Common Education Level in
              {{ injectedPeople?.get()?.country_specific.location.province }},
              Thailand ({{
                injectedPeople?.get()?.country_specific.education.latest_year
              }})
            </p>

            <ol class="pl-3">
              <li
                v-for="item in injectedPeople?.get()?.country_specific.education
                  .attainment_top_3"
                :key="`detail-education-level-${item.category}`"
                class="mb-2 fs-9"
              >
                <div class="row pl-1">
                  <div class="col-6">
                    <p class="text-base-900 fw-semibold fs-9">
                      {{ item.category }}
                    </p>
                  </div>
                  <div class="col-6">
                    <p class="text-end text-warning-500 fw-regular fs-9">
                      {{ numberThousandSeparator(item.value) }}
                      <span class="fw-bold">
                        ({{ Number(item.pct).toFixed(2) }}%)
                      </span>
                    </p>
                  </div>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>

      <!-- SECTION 4 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-warning-500 pl-2 mb-3"
      >
        <!-- <p class="fs-9 fw-semibold text-black mb-1">
          Closing the Literacy Gender Gap
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the literacy gender gap in the latest years, disaggregated by
          year and sex.
        </p> -->
      </div>

      <!-- LITERACY CHART -->
      <div class="mb-4">
        <!-- WIP HIDE DULU -->
        <!-- <highchart :options="literacyChartComp" /> -->
      </div>

      <!-- SECTION 4 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-warning-500 pl-2 mb-3"
      >
        <!-- <p class="fs-9 fw-semibold text-black mb-1">
          Distribution of Education Levels Over the Years
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Shows fluctuating trends in the number of individuals across various
          education levels over the years, with some categories
        </p> -->
      </div>

      <!-- SECTION 6 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mb-3"
      >
        <!-- <p class="fs-9 fw-semibold text-black mb-1">
          Top 5 GPP Contribution Chart in Thailand (1995-2022)
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing total distribution of GPP by sector (17)
        </p> -->
      </div>

      <!-- TOP 5 GPP CHART -->
      <div class="mb-4">
        <!-- WIP HIDE DULU -->
        <!-- <highchart :options="distributionGDPChartComp" /> -->
      </div>

      <!-- SECTION 7 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          GPP Per Capita by Product
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Assessing economic distribution, comparing the average of annual
          income with the household expenditure and poverty-line expenditure.
        </p>
      </div>

      <!-- GPP PRODUCT CHART -->
      <div class="mb-4">
        <highchart :options="economicOptionsComp" />
      </div>

      <!-- SECTION 8 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Thailand Top 5 Industries Contributing to GDP (%)
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing percentage of commodity
        </p>
      </div>

      <!-- GPP PRODUCT CHART -->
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
                v-for="(item, index) in injectedPeople
                  ?.get()
                  ?.country_specific.economy.gpp_sector.slice(0, 5)"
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
                      Baht
                      {{
                        numberThousandSeparator(
                          Number(
                            injectedPeople?.get()?.country_specific.economy
                              .annual_income_value,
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
                      Baht
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific.economy
                            .gpp_per_capita,
                        )
                      }}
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
                      injectedPeople?.get()?.country_specific.health
                        .hospital_total,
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
          <div class="col-12">
            <div
              class="d-flex flex-row justify-content-between border border-2 border-social-denim-blue rounded-3 h-100"
            >
              <div class="py-2 pl-2 pr-1">
                <p class="text-social-royal-blue fs-6 fw-semibold">
                  {{
                    numberThousandSeparator(
                      injectedPeople
                        ?.get()
                        ?.country_specific.health.medical_workers.reduce(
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
                width="60px"
              />
            </div>
          </div>
          <!-- <div class="col-6">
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
          </div> -->
        </div>
      </div>

      <!-- SECTION -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-denim-blue pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Prevalence of Disability for Ages >18 in Thailand
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the prevalence of disability in the province in
          {{
            injectedPeople?.get()?.country_specific.health.disabled_latest_year
          }}
        </p>
      </div>

      <!-- DISABiLITY CHART -->
      <div class="mb-4">
        <highchart :options="disabilityChartComp" />
      </div>

      <!-- SECTION 13 -->
      <div class="mb-3">
        <div class="p-3 border border-1 border-social-purple rounded-1">
          <p class="fw-medium fs-10 text-neutral-800 mb-2">
            Top 5 Common Diseases
          </p>

          <div class="d-flex flex-column gap-2">
            <div
              v-for="(item, index) in injectedPeople
                ?.get()
                ?.country_specific.health.disease.slice(0, 5)"
              :key="`highlight-health-disease-${index}`"
              class="d-flex flex-row align-items-center justify-content-between"
            >
              <div class="row">
                <div class="col-6">
                  <div class="d-flex flex-row align-items-start gap-2">
                    <div
                      class="bg-social-purple rounded-circle text-center d-flex flex-column align-items-center justify-content-center text-white fs-10"
                      style="height: 22.5px; width: 22.5px; aspect-ratio: 1 / 1"
                    >
                      {{ index + 1 }}
                    </div>

                    <span class="text-neutral-800 fw-regular fs-9">
                      {{ item.category }}
                    </span>
                  </div>
                </div>
                <div class="col-6">
                  <p class="text-neutral-900 fw-semibold fs-9">
                    {{ numberThousandSeparator(item.value) }} cases ({{
                      (
                        (item.value /
                          Number(
                            injectedPeople
                              ?.get()
                              ?.country_specific.health.disease.reduce(
                                (a, b) => a + b.value,
                                0,
                              ),
                          )) *
                        100
                      ).toFixed(2)
                    }}%)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-denim-blue pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Malnutrition Distribution Chart
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the prevalence of obesity among children, disaggregated by age
          group and malnutrition type.
        </p>
      </div>

      <!-- MALNUTRITION CHART -->
      <div class="mb-4">
        <highchart :options="malnutritionChartComp" />
      </div>

      <!-- WATER CAHYO -->
      <div class="mb-4">
        <div class="row g-2">
          <div class="col-4">
            <div
              class="border border-1 border-secondary-300 rounded-2 h-100 overflow-hidden"
            >
              <div class="position-relative h-100">
                <div
                  class="d-flex flex-column justify-content-between gap-2 p-2 h-100"
                >
                  <span class="text-neutral-800 fs-10 fw-medium">
                    Water Balance (availability vs usage)
                  </span>
                  <span class="text-secondary-700 fs-8 fw-medium">
                    {{
                      Number(
                        injectedPeople?.get()?.country_specific.hhs
                          .balance_of_water,
                      ).toFixed(2)
                    }}%
                  </span>
                </div>

                <div class="position-absolute top-0 end-0">
                  <img
                    src="@/assets/images/data-analyzer/people-waterdrop-background.png"
                    alt="waterdrop background"
                    width="70px"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div
              class="border border-1 border-secondary-300 rounded-2 h-100 overflow-hidden"
            >
              <div class="position-relative h-100">
                <div
                  class="d-flex flex-column justify-content-between gap-2 p-2 h-100"
                >
                  <span class="text-neutral-800 fs-10 fw-medium">
                    Ground Water Quality Score
                  </span>
                  <span class="text-secondary-700 fs-8 fw-medium">
                    <!-- WIP TANYA BANG FATHIR -->
                    6.4/10
                  </span>
                </div>

                <div class="position-absolute top-0 end-0">
                  <img
                    src="@/assets/images/data-analyzer/people-waterdrop-background.png"
                    alt="waterdrop background"
                    width="70px"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div
              class="border border-1 border-secondary-300 rounded-2 h-100 overflow-hidden"
            >
              <div class="position-relative h-100">
                <div
                  class="d-flex flex-column justify-content-between gap-2 p-2 h-100"
                >
                  <span class="text-neutral-800 fs-10 fw-medium">
                    Percentage of Use of Ground Water
                  </span>
                  <span class="text-secondary-700 fs-8 fw-medium">
                    {{
                      Number(
                        injectedPeople?.get()?.country_specific.hhs
                          .groundwater_used_vs_usable,
                      ).toFixed(2)
                    }}%
                  </span>
                </div>

                <div class="position-absolute top-0 end-0">
                  <img
                    src="@/assets/images/data-analyzer/people-waterdrop-background.png"
                    alt="waterdrop background"
                    width="70px"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div
              class="border border-1 border-secondary-300 rounded-2 h-100 overflow-hidden"
            >
              <div class="position-relative h-100">
                <div
                  class="d-flex flex-column justify-content-between gap-2 p-2 h-100"
                >
                  <span class="text-neutral-800 fs-10 fw-medium">
                    Water Consumption
                  </span>
                  <span class="text-secondary-700 fs-8 fw-medium">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific.hhs
                          .water_consumption_per_capita,
                      )
                    }}
                    <span class="fs-9">liter/person/day</span>
                  </span>
                </div>

                <div class="position-absolute top-0 end-0">
                  <img
                    src="@/assets/images/data-analyzer/people-waterdrop-background.png"
                    alt="waterdrop background"
                    width="70px"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div
              class="border border-1 border-secondary-300 rounded-2 h-100 overflow-hidden"
            >
              <div class="position-relative h-100">
                <div
                  class="d-flex flex-column justify-content-between gap-2 p-2 h-100"
                >
                  <span class="text-neutral-800 fs-10 fw-medium">
                    Annual Groundwater Availability per capita
                  </span>
                  <span class="text-secondary-700 fs-8 fw-medium">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific.hhs
                          .annual_stored_water_per_capita,
                      )
                    }}
                    m3/1000 person
                  </span>
                </div>

                <div class="position-absolute top-0 end-0">
                  <img
                    src="@/assets/images/data-analyzer/people-waterdrop-background.png"
                    alt="waterdrop background"
                    width="70px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-secondary-600 pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          The Access to Pipped Water Supply
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the percentage of household that have access to piped water
          supply in rural and urban.
        </p>
      </div>

      <!-- SECTION 13 -->
      <div class="">
        <div class="text-white">
          <div class="row g-2">
            <div class="col-6">
              <div
                class="border border-1 border-secondary-200 rounded-3 m-0 h-100"
              >
                <div
                  class="d-flex flex-row bg-white rounded-3 p-3 h-100 align-items-center gap-1"
                >
                  <div class="d-flex flex-column gap-1">
                    <span class="text-secondary-500 fw-semibold fs-7">
                      {{
                        Number(
                          injectedPeople?.get()?.country_specific.hhs
                            .village_with_wastewater_treatment,
                        )?.toFixed(2)
                      }}%
                    </span>
                    <span class="text-neutral-800 fw-medium fs-9">
                      of area are equipped with wastewater system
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
            <div class="col-6">
              <div
                class="border border-1 border-secondary-200 rounded-3 m-0 h-100"
              >
                <div
                  class="d-flex flex-row bg-white rounded-3 p-3 h-100 align-items-center gap-1"
                >
                  <div class="d-flex flex-column gap-1">
                    <span class="text-secondary-500 fw-semibold fs-7">
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific.hhs
                            .waste_solid_in_municipality,
                        )
                      }}
                      m³
                    </span>
                    <span class="text-neutral-800 fw-medium fs-9">
                      of solid waste are located within municupal areas
                    </span>
                  </div>
                  <img
                    src="@/assets/images/data-analyzer/people-solid-waste.png"
                    alt="people waste"
                    height="50px"
                  />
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
