<script lang="ts">
import Highcharts, { SeriesColumnOptions } from "highcharts";
// import {
//   peopleProvider,
//   type TPeopleProvider,
// } from "~/components/map/provider";
import { PeoplePHDto } from "..";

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
    // @ts-ignore module
    Highcharts.Templating.helpers.abs = (value: number) => Math.abs(value);

    const config = useRuntimeConfig();
    const injectedPeople = inject<TPeopleProvider<PeoplePHDto>>(peopleProvider);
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
  data() {
    return {
      //   data: null as PeopleDto | null,
    };
  },
  computed: {
    // TO BE DELETED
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
        ?.country_specific?.economy?.gdp_chart.map((item) => ({
          y: Number(item.value),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const giniArr = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.gdp_chart.map((item) => ({
          y: Number(item.gini_ratio),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const povArr = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.gdp_chart.map((item) => ({
          y: Number(item.poverty),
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
          // {
          //   // name: "Registrations",
          //   colorByPoint: true,
          //   innerSize: "75%",
          //   size: "100%",
          //   enableMouseTracking: false,
          //   data: this.injectedPeople
          //     ?.get()
          //     ?.country_specific.economy.industries.map((item, index) => ({
          //       name: item.industry,
          //       y: item.value,
          //       // color: this.industryColorArr[index],
          //     })),
          // },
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
        ?.country_specific.employment.employment_status_trend_chart.map(
          (item) => item.employment_rate,
        );
      const underemployment = this.injectedPeople
        ?.get()
        ?.country_specific.employment.employment_status_trend_chart.map(
          (item) => item.underemployment_rate,
        );
      const laborForce = this.injectedPeople
        ?.get()
        ?.country_specific.employment.employment_status_trend_chart.map(
          (item) => item.labor_force_participation_rate,
        );
      const unemployment = this.injectedPeople
        ?.get()
        ?.country_specific.employment.employment_status_trend_chart.map(
          (item) => item.unemployment_rate,
        );
      const year = this.injectedPeople
        ?.get()
        ?.country_specific.employment.employment_status_trend_chart.map(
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
            // type: "line",
            type: "column",
            stack: "Stack1",
            data: unemployment,
            color: "#7D3E1F",
          },
          {
            name: "Underemployment Rate",
            // type: "column",
            // stack: "Stack1",
            type: "line",
            data: underemployment,
            color: "#C96432",
          },
          {
            name: "Labor Force Participation Rate",
            type: "line",
            data: laborForce,
            color: "#FFDFCF",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    educationFluctutationChartComp() {
      const privateArr = this.injectedPeople
        ?.get()
        ?.country_specific.education.education_infrastructure.map(
          (item) => item.private,
        );
      const publicArr = this.injectedPeople
        ?.get()
        ?.country_specific.education.education_infrastructure.map(
          (item) => item.public,
        );
      const totalArr = this.injectedPeople
        ?.get()
        ?.country_specific.education.education_infrastructure.map(
          (item) => item.total,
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
          width: "100%",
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

        xAxis: {
          categories: this.injectedPeople
            ?.get()
            ?.country_specific.education.education_infrastructure.map(
              (item) => item.period,
            ),
        },

        yAxis: {
          title: "Area (in ha)",
        },

        series: [
          {
            name: "Total",
            type: "column",
            data: totalArr,
            color: "#746900",
          },
          {
            name: "Public School",
            type: "column",
            data: publicArr,
            color: "#C2B015",
          },
          {
            name: "Private School",
            type: "column",
            data: privateArr,
            color: "#E2CB04",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    malnutritionChartComp() {
      const categories = [
        "0-13 years old",
        "13-30 years old",
        "30-60 years old",
        "60 years old",
      ];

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
          width: "100%",
          layout: "horizontal",
          itemStyle: {
            textOverflow: undefined,
            width: 120,
          },
        },

        // plotOptions: {
        //   column: {
        //     stacking: "normal",
        //   },
        // },

        yAxis: {
          title: "Area (in ha)",
        },

        series: [
          {
            name: "Stunting",
            type: "column",
            data: [51, 44, 46, 47],
            color: "#8797FF",
          },
          {
            name: "Wasting",
            type: "column",
            data: [22, 26, 17, 41],
            color: "#6E81FF",
          },
          {
            name: "Underweight",
            type: "column",
            data: [31, 16, 15, 34],
            color: "#4457D1",
          },
          {
            name: "Overweight",
            type: "column",
            data: [31, 16, 15, 34],
            color: "#33429E",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    distributionGDPChartComp() {
      // WIP NOT IN API, BANG FATHIR: DI HIDE DULU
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
    literacyChartComp() {
      const femaleArr = this.injectedPeople
        ?.get()
        ?.country_specific.education.literacy_rate.map((item) => item.female);
      const maleArr = this.injectedPeople
        ?.get()
        ?.country_specific.education.literacy_rate.map((item) => item.male);
      const yearArr = this.injectedPeople
        ?.get()
        ?.country_specific.education.literacy_rate.map((item) => item.year);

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

        xAxis: {
          categories: yearArr,
        },

        yAxis: {
          max: 100,
          title: { text: undefined },
        },

        series: [
          {
            name: "Male",
            data: maleArr,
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
            data: femaleArr,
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
                      .households_total,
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
                      .population_growth_pct,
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
          <div class="col-12 mt-0">
            <div
              class="d-flex flex-column border border-1 border-orange-primary rounded-3 p-3 gap-1"
            >
              <span class="text-neutral-700 fs-9 fw-medium">
                The majority of employment status are:
              </span>
              <div>
                <ol class="text-tertiary-700 fs-8 fw-medium pl-3">
                  <li
                    v-for="item in injectedPeople
                      ?.get()
                      ?.country_specific.employment.employment_top_10_category.slice(
                        0,
                        3,
                      )"
                    :key="`highlight-employment-status-${item}`"
                  >
                    <span>
                      {{ item }}
                    </span>
                  </li>
                </ol>
              </div>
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
                      .unemployment_rate,
                  ).toFixed(2)
                }}%
              </span>
              <span class="text-neutral-700 fw-medium fs-9">
                of community are unemployed graduated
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
                      .underemployment_rate,
                  ).toFixed(2)
                }}%
              </span>
              <span class="text-neutral-700 fw-medium fs-9">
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
          Employment chart in Phillipine 2024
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
                    <span class="text-warning-500 fs-7 fw-semibold">
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific.education
                            .graduated_from_school,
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
                    <span class="text-warning-500 fs-7 fw-semibold">
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific.education
                            .graduated_from_college,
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

      <!-- SECTION 4 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-dark-yellow pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Closing the Literacy Gender Gap
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the literacy gender gap in the latest years, disaggregated by
          year and sex.
        </p>
      </div>

      <!-- LITERACY CHART -->
      <div class="mb-4">
        <highchart :options="literacyChartComp" />
      </div>

      <!-- SECTION 4 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-dark-yellow pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Fluctuation in Education Infrastructure by School Type in the
          Philippines (2019-2024)
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing the education infrastructure in the latest years,
          disaggregated by school year, education level, and region.
        </p>
      </div>

      <!-- FLUCTUATION EDUCATION CHART -->
      <div class="">
        <highchart :options="educationFluctutationChartComp" />
      </div>

      <!-- SECTION 6 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Philippine GDP per Capita, Net Income, and Gini Ratio (Current Prices)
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
          Distribution of gross domestic product by economic sector, Phillipine,
          1839 to 2016
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Distribution of gross domestic product by economic sector, Phillipine,
          1839 to 2016
        </p>
      </div>

      <!-- DISTRIBUTION GDP CHART -->
      <div class="mb-4">
        <highchart :options="distributionGDPChartComp" />
      </div>

      <!-- SECTION 8 -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Top 5 Industries Contributing to Philippine's GDP
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Showing top 5 distribution of GDP among 52 sectors
        </p>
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
                      PhP
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific.economy
                            .average_income,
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
                      PhP
                      {{
                        numberThousandSeparator(
                          injectedPeople?.get()?.country_specific.economy
                            .gdp_current_price_per_capita,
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
          <div class="col-6">
            <div
              class="d-flex flex-row justify-content-between border border-2 border-social-denim-blue rounded-3 h-100"
            >
              <div class="py-2 pl-2 pr-1">
                <p class="text-social-royal-blue fs-6 fw-semibold">
                  {{
                    numberThousandSeparator(
                      Number(
                        injectedPeople?.get()?.country_specific.health
                          .medical_midwives,
                      ) +
                        Number(
                          injectedPeople?.get()?.country_specific.health
                            .medical_nurses,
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
          <div class="col-6">
            <div
              class="d-flex flex-row justify-content-between border border-2 border-social-denim-blue rounded-3 h-100"
            >
              <div class="py-2 pl-2 pr-1">
                <p class="text-social-royal-blue fs-6 fw-semibold">
                  {{
                    numberThousandSeparator(
                      Number(
                        injectedPeople?.get()?.country_specific.health
                          .medical_dentists,
                      ) +
                        Number(
                          injectedPeople?.get()?.country_specific.health
                            .medical_doctors,
                        ),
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

      <!-- SECTION -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-denim-blue pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Prevalence of Malnutrition
        </p>
        <p class="fs-10 fw-medium text-text-light-base-second">
          Show the prevalence of obesity among children and teenager,
          disaggregated by age group and malnutrition type
        </p>
      </div>

      <!-- MALNUTRITION CHART -->
      <div class="mb-4">
        <highchart :options="malnutritionChartComp" />
      </div>

      <!-- SECTION -->
      <div
        class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-royal-blue pl-2 mb-3"
      >
        <p class="fs-9 fw-semibold text-black mb-1">
          Top 3 Drinking Water Source in
          {{ injectedPeople?.get()?.country_specific.location.province }}
        </p>
      </div>

      <!-- SECTION 11 -->
      <div class="d-flex flex-column gap-3 mb-3">
        <div
          v-for="(item, index) in injectedPeople
            ?.get()
            ?.country_specific.hhs.drinking_water_supply.slice(0, 3)"
          :key="`highlight-drink-source-${item.category}`"
          class="d-flex flex-row justify-content-between align-items-center"
        >
          <div class="d-flex flex-row align-items-center gap-3">
            <div
              class="bg-social-royal-blue rounded-circle text-center d-flex flex-column align-items-center justify-content-center text-white fs-10"
              style="height: 22.5px; width: 22.5px; aspect-ratio: 1 / 1"
            >
              {{ index + 1 }}
            </div>
            <img
              src="assets/images/data-analyzer/drink-source/Air Isi Ulang.png"
              alt="water"
              width="60px"
            />
            <div>
              <p class="fw-semibold fs-9 text-neutral-700 mb-1">
                {{ item.category }}
              </p>
            </div>
          </div>
          <div class="rounded-3 p-2 bg-social-light-blue text-center">
            <span class="fw-medium fw-8 text-secondary-500"
              >{{
                (
                  (Number(item.value) /
                    Number(
                      injectedPeople
                        ?.get()
                        ?.country_specific.hhs.drinking_water_supply.reduce(
                          (a, b) => a + b.value,
                          0,
                        ),
                    )) *
                  100
                ).toFixed(2)
              }}%</span
            >
          </div>
        </div>
      </div>

      <!-- DRINKING WATER CHART -->
      <!-- <div class="mb-2">
        <div class="row">
          <div class="col-12">
            <highchart :options="waterOptionsComp" />
          </div>
        </div>
      </div> -->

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
            <!-- <p class="fw-medium fs-9">
              The majority of wastewater disposal from bathrooms/kitchens goes
              to:
            </p> -->
          </div>

          <div class="rounded-3 bg-white row g-0 p-3">
            <div
              class="col-12 d-flex flex-column text-center justify-content-between gap-2"
            >
              <span class="fw-medium fs-9 text-neutral-800">
                5 Most Used Households Wastewater Management
              </span>
              <!-- <span class="fw-semibold fs-6 text-secondary-600">
                1.2100.000 liter/day
              </span> -->
              <div>
                <ol class="text-neutral-800 fw-regular fs-9 pl-3">
                  <li
                    v-for="item in injectedPeople
                      ?.get()
                      ?.country_specific.hhs.wastewater.slice(0, 5)"
                    :key="`highlight-employment-status-${item.category}`"
                  >
                    <div class="d-flex flex-row justify-content-between mb-2">
                      <span class="text-neutral-800 fw-regular fs-9 text-start">
                        {{ item.category }}
                      </span>

                      <span class="text-secondary-500 fw-medium fs-9 text-end">
                        {{ numberThousandSeparator(item.value) }} Households
                      </span>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!--  -->
    </div>
  </section>
</template>
