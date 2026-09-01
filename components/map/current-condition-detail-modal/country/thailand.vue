<script lang="ts">
import { SeriesColumnOptions } from "highcharts";
import {
  peopleProvider,
  siteInformationProvider,
  TSiteInformationProvider,
  type TPeopleProvider,
} from "~/components/map/provider";
import type {
  PeopleDto,
  PeopleGeneralDto,
  PeopleTHDto,
} from "~/components/map/data-analyzer/3-current-condition/people";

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
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
  },
  setup() {
    const injectedPeople = inject<TPeopleProvider<PeopleTHDto>>(peopleProvider);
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
      injectedPeople,
      injectedSiteInformation,
      industryColorArr,
      drinkSourceMappingArr,
      waterSourceMappingArr,
      ageColorArr,
      housingColorArr,
    };
  },
  computed: {
    industryOptionsComp() {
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
            data: this.injectedPeople
              ?.get()
              ?.country_specific?.economy?.gpp_sector?.slice(0, 5)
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
    //
    //
    // --
    //
    //
    ageChartComp() {
      const categories = this.injectedPeople
        ?.get()
        ?.country_specific?.demography?.population_pyramid?.map(
          (item) => item.age_group,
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
    employmentDistributionChartComp() {
      const categories = [
        "Outside Labour Force",
        "Unemployed Graduates",
        "Employed Graduates",
      ];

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
            data: [632, 727, 3202],
            color: "#7D3E1F",
          },
          {
            name: "Female",
            data: [814, 841, 3714],
            color: "#FF925C",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },
    educationChartComp() {
      // const categories = [
      //   "Outside Labour Force",
      //   "Unemployed Graduates",
      //   "Employed Graduates",
      // ];

      const temp = {
        chart: {
          type: "area",
          height: "350",
          backgroundColor: "transparent",
        },

        title: {
          text: undefined,
        },

        // xAxis: {
        //   categories,
        // },

        plotOptions: {
          area: {
            label: {
              enabled: false,
            },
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
            data: [
              null,
              null,
              null,
              null,
              null,
              2,
              9,
              13,
              50,
              170,
              299,
              438,
              841,
              1169,
              1703,
              2422,
              3692,
              5543,
              7345,
              12298,
              18638,
              22229,
              25540,
              28133,
              29463,
              31139,
              31175,
              31255,
              29561,
              27552,
              26008,
              25830,
              26516,
              27835,
              28537,
              27519,
              25914,
              25542,
              24418,
              24138,
              24104,
              23208,
              22886,
              23305,
              23459,
              23368,
              23317,
              23575,
              23205,
              22217,
              21392,
              19008,
              13708,
              11511,
              10979,
              10904,
              11011,
              10903,
              10732,
              10685,
              10577,
              10526,
              10457,
              10027,
              8570,
              8360,
              7853,
              5709,
              5273,
              5113,
              5066,
              4897,
              4881,
              4804,
              4717,
              4571,
              4018,
              3822,
              3785,
              3805,
              3750,
              3708,
              3708,
              3708,
              3708,
            ],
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
            data: [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              1,
              5,
              25,
              50,
              120,
              150,
              200,
              426,
              660,
              863,
              1048,
              1627,
              2492,
              3346,
              4259,
              5242,
              6144,
              7091,
              8400,
              9490,
              10671,
              11736,
              13279,
              14600,
              15878,
              17286,
              19235,
              22165,
              24281,
              26169,
              28258,
              30665,
              32146,
              33486,
              35130,
              36825,
              38582,
              40159,
              38107,
              36538,
              35078,
              32980,
              29154,
              26734,
              24403,
              21339,
              18179,
              15942,
              15442,
              14368,
              13188,
              12188,
              11152,
              10114,
              9076,
              8038,
              7000,
              6643,
              6286,
              5929,
              5527,
              5215,
              4858,
              4750,
              4650,
              4600,
              4500,
              4490,
              4300,
              4350,
              4330,
              4310,
              4495,
              4477,
              4489,
              4380,
            ],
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
          text: "Malaysian Housing<br>Distribution 2023",
          // text: "Browser<br>shares<br>January<br>2022",
          align: "center",
          verticalAlign: "middle",
          y: 60,
          style: {
            fontSize: "13.5px",
          },
        },

        // xAxis: {
        //   categories,
        // },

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
            name: "Browser share",
            innerSize: "70%",
            data: [[73.86], [11.97], [5.52], [2.98], [1.9], [3.77]],
          },
        ],
      } as Highcharts.Options;

      return temp;
    },

    waterComparisonChartComp() {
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

        plotOptions: {
          line: {
            marker: {
              enabled: false,
            },
            label: {
              enabled: false,
            },
          },
        },

        tooltip: {
          shared: true,
        },

        legend: {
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
            data: [
              43934, 48656, 65165, 81827, 112143, 142383, 171533, 165174,
              155157, 161454, 154610, 168960, 171558,
            ],
          },
          {
            name: "Non-Domestic Water Consumption",
            color: "#125E92",
            data: [
              24916, 37941, 29742, 29851, 32490, 30282, 38121, 36885, 33726,
              34243, 31050, 33099, 33473,
            ],
          },
          {
            name: "Production of Water Supplied",
            color: "#4591C5",
            data: [
              11744, 30000, 16005, 19771, 20185, 24377, 32147, 30912, 29243,
              29213, 25663, 28978, 30618,
            ],
            dashStyle: "Dash",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },

    //

    employmentChartComp() {
      const employment = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.employment_trend_chart?.map(
          (item) => item.employment,
        );
      const unemployment = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.employment_trend_chart?.map(
          (item) => item.unemployment,
        );

      const quarter = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.employment_trend_chart?.map(
          (item) => item.quarter,
        );

      const year = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.employment_trend_chart?.map(
          (item) => item.year,
        );

      const monthObj: Record<string, number> = {
        "Quarter 1": 0,
        "Quarter 2": 3,
        "Quarter 3": 6,
        "Quarter 4": 9,
      };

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
            pointStart: Date.UTC(
              Number(year?.[0]),
              monthObj[quarter?.[0] || ""],
              1,
            ),
            pointInterval: 3,
            pointIntervalUnit: "month",
          },
        },

        yAxis: {
          title: undefined,
          labels: {
            format: "{value}%",
          },
          ceiling: 100,
        },

        xAxis: {
          type: "datetime",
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

    educationFluctutationChartComp() {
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
            name: "Total",
            type: "column",
            data: [51, 44, 46, 47, 53],
            color: "#746900",
          },
          {
            name: "Public School",
            type: "column",
            data: [22, 26, 17, 41, 32],
            color: "#C2B015",
          },
          {
            name: "Private School",
            type: "column",
            data: [31, 16, 15, 34, 46],
            color: "#E2CB04",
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
      const categories = [
        "Autism",
        "Hearing or Communication Impairment",
        "Intellectual Impairment",
        "Learning Impairment",
        "Mentally and behaviorally",
        "Multiple Disabilities",
        "Physical Impairment",
        "Unspecified",
        "Visual Impairment",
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

        plotOptions: {
          column: {
            stacking: "normal",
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
            data: [51, 44, 46, 47, 53, 25],
            stack: "Stack1",
            color: "#ADB8FF",
          },
          {
            name: "Women",
            type: "column",
            data: [22, 26, 17, 41, 32, 9],
            stack: "Stack1",
            color: "#6E81FF",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },

    malnutritionChartComp() {
      const categories = ["0-5 years old", "6-14 years old", "Adult years old"];

      const temp = {
        chart: {
          height: "200px",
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
            color: "#ADB8FF",
          },
          {
            name: "Obesity",
            type: "column",
            data: [31, 16, 15, 34],
            color: "#6E81FF",
          },
          {
            name: "Wasting",
            type: "column",
            data: [22, 26, 17, 41],
            color: "#33429E",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },

    economicOptionsComp() {
      const income = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.expenditure_chart?.map((item) => ({
          y: Number(item.avg_monthly_income),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const expend = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.expenditure_chart?.map((item) => ({
          y: Number(item.avg_household_expenditure),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const poverty = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.expenditure_chart?.map((item, index) => ({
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
        <div>
          <p class="fw-medium fs-7 lh-150">
            The selected area is located in the
            <!-- [name of District] -->
            {{ injectedPeople?.get()?.country_specific?.location?.district }}
            District,
            <!-- [name of province] -->
            {{ injectedPeople?.get()?.country_specific?.location?.province }}
            Province, home to a population of approximately
            <!-- [X of people] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.population_total,
              )
            }}, comprising
            <!-- [X total number of households] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.population_houses,
              )
            }}. The population consists of
            <!-- [X total number of males] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.population_male,
              )
            }}
            males and
            <!-- [X total number of females] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.population_female,
              )
            }}
            females, all of whom could potentially be impacted by the project.
          </p>
          <br />
          <p class="fw-medium fs-7 lh-150">
            <!-- [Name of province] -->
            {{ injectedPeople?.get()?.country_specific?.location?.province }}
            Province has a population density of approximately
            <!-- [X people per sq km in density] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.population_density_per_sq_km,
              )
            }}. The province has experienced notable migration trends, with
            <!-- [X people] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.migrants_out,
              )
            }}
            migrating out and
            <!-- [X people] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.migrants_in,
              )
            }}
            immigrating from other province and/or countries as of
            <!-- [last_year] -->
            {{
              injectedPeople?.get()?.country_specific?.demography?.latest_year
            }}.
          </p>
        </div>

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
                      ?.population_density_per_sq_km,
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
                      ?.migrants_in,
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
                      ?.migrants_out,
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
                        ?.migrants_in,
                    ) -
                      Number(
                        injectedPeople?.get()?.country_specific?.demography
                          ?.migrants_out,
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
            Thailand Population Pyramid (by Age Group and Gender)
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
          The unemployment rate in
          <!-- [name of province]  -->
          {{}} Province consists of
          <!-- [X unemployed men]  -->
          {{}} men and
          <!-- [Y unemployed woman]  -->
          {{}} women. The majority of the population is employed in the
          <!-- [most prominent sector in the province]  -->
          {{}} sector, with most individuals working as
          <!-- [most common occupation category in the province]  -->
          {{}}, and primarily engaged as
          <!-- [most common employment status category in the province]  -->
          {{}} as of
          <!-- [last_year]  -->
          {{}}.
        </p>
        <!--  -->
        <div class="row g-2">
          <div class="col-3">
            <div
              class="d-flex flex-column justify-content-between border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 fs-7 fw-medium">
                Total unemployed men
              </span>
              <span class="text-tertiary-700 fs-5 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.unemployed_male_total_pct,
                  ).toFixed(2)
                }}%
              </span>
            </div>
          </div>
          <div class="col-3">
            <div
              class="d-flex flex-column justify-content-between border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 fs-7 fw-medium">
                Total unemployed women
              </span>
              <span class="text-tertiary-700 fs-5 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.unemployed_female_total_pct,
                  ).toFixed(2)
                }}%
              </span>
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column justify-content-between border border-1 border-orange-primary rounded-3 p-3 gap-1 h-100"
            >
              <span class="text-neutral-700 fs-7 fw-medium">
                Majority of employment sector
              </span>
              <div>
                <span class="text-tertiary-700 fs-5 fw-medium">
                  {{
                    injectedPeople?.get()?.country_specific?.employment
                      ?.employed_sector_category
                  }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-orange-primary-darker pl-2 mb-3"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Thailand Employment Status Trend (Monthly, 2024)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing the full picture of employment status (category:employment
            rate, labor force participation rate, underemployment rate,
            unemployment rate) in the jurisdiction, by the availability of
            annual rate and percentage 3 top sector.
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
      <div class="d-flex flex-column gap-4">
        <!--  -->
        <div class="d-flex flex-row align-items-center gap-2">
          <span class="fw-semibold fs-6 text-neutral-1000"> Education </span>
          <Icon
            name="mdi:warning-circle-outline"
            filled
            style="height: 23px; width: 23px"
          />
        </div>
        <!--  -->
        <div class="row">
          <div class="col-6">
            <span class="text-neutral-800 fw-medium fs-7">
              In
              <!-- [name of province] -->
              {{ injectedPeople?.get()?.country_specific?.location?.province }}
              Province, the majority of the population has attained education up
              to the
              <!-- [most common grade_1] -->
              {{
                injectedPeople?.get()?.country_specific?.education
                  ?.attainment_top_3?.[0]?.category
              }}
              level, with approximately
              <!-- [X number of people] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.attainment_top_3?.[0]?.value,
                )
              }}
              individuals reaching this level. Additionally,
              <!-- [X number of people] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.attainment_top_3?.[1]?.value,
                )
              }}
              individuals have reached
              <!-- [most common grade_2] -->
              {{
                injectedPeople?.get()?.country_specific?.education
                  ?.attainment_top_3?.[1]?.category
              }}, and
              <!-- [X number of people] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.attainment_top_3?.[2]?.value,
                )
              }}
              have attained
              <!-- [most common grade_3] -->
              {{
                injectedPeople?.get()?.country_specific?.education
                  ?.attainment_top_3?.[2]?.category
              }}. Around
              <!-- [X number of male] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.attainment_higher_level_male,
                )
              }}
              males and
              <!-- [X number of female] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.attainment_higher_level_female,
                )
              }}
              females has completed
              <!-- [higher level education] -->
              {{
                injectedPeople?.get()?.country_specific?.education
                  ?.attainment_highest_category
              }}, representing the higher educational attainment in the region.
            </span>
          </div>
          <div class="col-6">
            <div
              class="border border-1 border-orange-primary rounded-3 p-3 gap-1"
            >
              <p class="fw-medium fs-7 text-neutral-800 mb-2">
                Top 3 Most Common Education Level in
                {{
                  injectedPeople?.get()?.country_specific?.location?.province
                }}, Thailand ({{
                  injectedPeople?.get()?.country_specific?.education
                    ?.latest_year
                }})
              </p>

              <ol class="pl-3">
                <li
                  v-for="item in injectedPeople?.get()?.country_specific
                    .education.attainment_top_3"
                  :key="`detail-education-level-${item.category}`"
                  class="mb-2"
                >
                  <div class="row pl-1">
                    <div class="col-6">
                      <p class="text-base-900 fw-semibold fs-7">
                        {{ item.category }}
                      </p>
                    </div>
                    <div class="col-6">
                      <p class="text-end text-warning-500 fw-regular fs-7">
                        {{ numberThousandSeparator(item.value) }}
                        <span class="fw-bold"
                          >({{ Number(item.pct).toFixed(2) }}%)</span
                        >
                      </p>
                    </div>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-dark-yellow pl-2 mb-3"
        >
          <!-- WIP HIDE DULU -->
          <!-- <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Thailand Literacy Gender Gap disaggregated by Year and Sex
            (Percentage, 2020–2024)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing the literacy gender gap in the latest years, disaggregated
            by year and sex.
          </p> -->
        </div>
        <!-- LITERACY CHART -->
        <div class="">
          <!-- <highchart :options="literacyChartComp" /> -->
        </div>
        <!--  -->
        <div class="row g-2">
          <div class="col-6">
            <p class="text-neutral-800 fw-medium fs-7">
              Many students who graduated from Grade 12, pursued further studies
              or entered the workforce in
              <!-- [most common continued their studies/went to work_1]  -->
              {{
                injectedPeople?.get()?.country_specific?.education
                  ?.g12_work?.[0]?.category
              }}, with approximately
              <!-- [X number of the most common continued their studies/went to work_1]  -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.g12_work?.[0]?.value,
                )
              }}
              individuals choosing this path. This was followed by
              <!-- [most common continued their studies/went to work_2]  -->
              {{
                injectedPeople?.get()?.country_specific?.education
                  ?.g12_work?.[1]?.category
              }}
              with
              <!-- [X number of the most common continued their studies/went to work_2]  -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.g12_work?.[1]?.value,
                )
              }}
              individuals, and
              <!-- [most common continued their studies/went to work_3]  -->
              {{
                injectedPeople?.get()?.country_specific?.education
                  ?.g12_work?.[2]?.category
              }}, with
              <!-- [X number of the most common continued their studies/went to work_3]  -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.g12_work?.[2]?.value,
                )
              }}
              individuals, as of
              <!-- [latest_year]  -->
              {{
                injectedPeople?.get()?.country_specific?.education?.latest_year
              }}.
            </p>
          </div>
          <div class="col-6 d-flex flex-column gap-2">
            <p class="text-neutral-800 fw-medium fs-7">
              Meanwhile, in
              <!-- [latest_year]  -->
              {{
                injectedPeople?.get()?.country_specific?.education?.latest_year
              }}, the literacy rate among the population aged 6 years and above
              in the
              <!-- [name of province]  -->
              {{ injectedPeople?.get()?.country_specific?.location?.province }}
              Province stands at
              <!-- [X % literacy rate for female]  -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.education
                    ?.literacy_rate_female_pct,
                ).toFixed(2)
              }}% for females and
              <!-- [Y% literacy rate for male]  -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.education
                    ?.literacy_rate_male_pct,
                ).toFixed(2)
              }}% for males. Additionally,
              <!-- [X number for female]  -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.literacy_rate_can_read_not_study_female,
                )
              }}
              females and
              <!-- [X number for male]  -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.literacy_rate_can_read_not_study_male,
                )
              }}
              males who did not attend school are still able to read.
            </p>
            <p class="text-neutral-800 fw-medium fs-7">
              The province's educational infrastructure includes
              <!-- [X number of schools]  -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.education_infrastructure_school,
                )
              }}
              schools, with
              <!-- [X number of classroom]  -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.education_infrastructure_classroom,
                )
              }}
              classrooms, serving
              <!-- [X number of studenrs]  -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.education
                    ?.education_infrastructure_student,
                )
              }}
              students. This data provides valuable insights into the province's
              educational capacity and its potential for community engagement in
              the implementation of the Nature-based Solutions (NbS) project.
            </p>
          </div>
        </div>
        <!--  -->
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
        <div class="d-flex flex-column gap-3">
          <div
            class="text-neutral-800 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
          >
            <p>
              In
              <!-- [name of province] -->
              {{ injectedPeople?.get()?.country_specific?.location?.province }}
              Province, the Gross Provincial Product (GPP) at current market
              price for
              <!-- [latest_year period] -->
              {{
                injectedPeople?.get()?.country_specific?.economy?.latest_year
              }}
              was approximately
              <!-- [X Baht] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.gpp_per_capita,
                )
              }}
              Baht per capita. This economic output was predominantly driven by
              the
              <!-- [sector category_1] -->
              {{
                injectedPeople?.get()?.country_specific?.economy?.gpp_sector[0]
                  .category
              }},
              <!-- [sector category_2] -->
              {{
                injectedPeople?.get()?.country_specific?.economy
                  ?.gpp_sector?.[1]?.category
              }}
              <!-- [sector category_3] -->
              {{
                injectedPeople?.get()?.country_specific?.economy
                  ?.gpp_sector?.[2]?.category
              }}
              <!-- [sector category_4] -->
              {{
                injectedPeople?.get()?.country_specific?.economy
                  ?.gpp_sector?.[3]?.category
              }}
              and
              <!-- [sector category_5] -->
              {{
                injectedPeople?.get()?.country_specific?.economy
                  ?.gpp_sector?.[4]?.category
              }}
              sectors.
            </p>
            <p>
              The average annual income in the province was
              <!-- [X Baht] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.annual_income_value,
                )
              }}
              Baht, with average household expenditures totaling
              <!-- [X Baht] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.household_expenditure_average,
                )
              }}
              Baht. Monthly household expenditure accounted for
              <!-- [X percentage of average household expenditure] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.household_expenditure_average_pct,
                )?.toFixed(2)
              }}% of the total income, while expenditure at the poverty line
              represented approximately
              <!-- [X percentage of average poverty-line expenditure] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.household_expenditure_poverty_pct,
                )?.toFixed(2)
              }}%. The Consumer Price Index (CPI) for
              <!-- [latest_year] -->
              {{
                injectedPeople?.get()?.country_specific?.economy
                  ?.cpi_latest_year
              }}
              stood at
              <!-- [X] -->
              {{ injectedPeople?.get()?.country_specific?.economy?.cpi_value }},
              reflecting inflation trends mainly influenced by the
              <!-- [commodity group category_1] -->
              {{
                injectedPeople?.get()?.country_specific?.economy?.cpi_group?.[0]
                  ?.category
              }},
              <!-- [commodity group category_2] -->
              {{
                injectedPeople?.get()?.country_specific?.economy?.cpi_group?.[1]
                  ?.category
              }}, and
              <!-- [commodity group category_3] -->
              {{
                injectedPeople?.get()?.country_specific?.economy?.cpi_group?.[2]
                  ?.category
              }}
              commodity groups.
            </p>
            <p>
              In terms of land use,
              <!-- [name of province] -->
              {{ injectedPeople?.get()?.country_specific?.location?.province }}
              Province is predominantly used for
              <!-- [most of land type] -->
              {{
                injectedPeople?.get()?.country_specific?.economy
                  ?.land_use_category
              }}
              covering approximately
              <!-- [X area of most of land type] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.land_use_value,
                )
              }}
              out of
              <!-- [X total area] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.land_use_total,
                )
              }}
              in the province. Additionally, rice cultivation spans
              <!-- [X total area of rice planted area] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.crop_rice_planted_area,
                )
              }}
              Rai, with a harvested area of
              <!-- [X total area of rice harvested area] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.crop_rice_harvested_area,
                )
              }}
              Rai and a total production of
              <!-- [X total production] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.crop_rice_production,
                )
              }}
              tons in
              <!-- [latest_year period] -->
              {{
                injectedPeople?.get()?.country_specific?.economy?.latest_year
              }}.
            </p>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mt-2 mb-2"
        >
          <!-- <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Thailand Top 5 GPP Contributors by Sector (Percentage, 1995–2022)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing total distribution of GPP by sector (17)
          </p> -->
        </div>
        <!--  -->
        <div class="">
          <div class="row">
            <div class="col-8">
              <!-- WIP HIDE DULU -->
              <!-- <highchart :options="distributionGDPChartComp" /> -->
            </div>
            <div class="col-4"></div>
          </div>
        </div>
        <!--  -->
        <p class="text-neutral-800 fw-medium fs-7">
          The industrial sector in Thailand is experiencing rapid growth. In
          <!-- [name of province] -->
          {{ injectedPeople?.get()?.country_specific?.location?.province }}
          Province, there were
          <!-- [X number of factories] -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.economy
                ?.factories_operation_total,
            )
          }}
          factories employing
          <!-- [X number of total employee] -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.economy
                ?.factories_operation_employee,
            )
          }}
          people, with investments reaching approximately
          <!-- [X million baht] -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.economy
                ?.factories_operation_investment,
            )
          }}
          million Baht during
          <!-- [latest_year period] -->
          {{
            injectedPeople?.get()?.country_specific?.economy
              ?.factories_operation_latest_year
          }}. These economic indicators highlight the key factors contributing
          to potential environmental pressures within the province, emphasizing
          the need for effective mitigation strategies in planning Nature-based
          Solutions (NbS) projects.
        </p>
        <!--  -->

        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mt-2 mb-2"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Thailand GPP Per Capita, Income, and Expenditure (Current Price,
            2012–2024)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Assessing economic distribution, comparing the average of annual
            income with the household expenditure and poverty-line expenditure.
          </p>
        </div>
        <!--  -->
        <div class="">
          <highchart :options="economicOptionsComp" />
        </div>
        <!--  -->

        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mt-2 mb-2"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Thailand Top 5 Industries Contributing to GDP (%)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing percentage of commodity
          </p>
        </div>
        <!--  -->
        <div class="row g-2">
          <div class="col-8">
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
                    v-for="(item, index) in injectedPeople
                      ?.get()
                      ?.country_specific?.economy?.gpp_sector?.slice(0, 5)"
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
                          {{
                            numberThousandSeparator(
                              injectedPeople?.get()?.country_specific?.economy
                                ?.annual_income_value,
                            )
                          }}
                          Baht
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
                          {{
                            numberThousandSeparator(
                              injectedPeople?.get()?.country_specific?.economy
                                ?.gpp_per_capita,
                            )
                          }}
                          Baht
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
        <div class="d-flex flex-column gap-3">
          <p
            class="text-neutral-800 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
          >
            In the
            <!-- [name of district] -->
            {{ injectedPeople?.get()?.country_specific?.location?.district }}
            District, there are a total of
            <!-- [X number of all health facilities] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health?.hospital_total,
              )
            }}
            health facilities, consists of
            <!-- [X number of private hospitals] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health?.hospital[2]
                  .value,
              )
            }}
            private hospitals,
            <!-- [X number of government hospitals] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health?.hospital[1]
                  .value,
              )
            }}
            government hospitals,
            <!-- [X number of clinics] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health?.hospital[0]
                  .value,
              )
            }}
            clinics,
            <!-- [X number of sub-district health promoting hospital] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health?.hospital[4]
                  .value,
              )
            }}
            sub-district health promoting hospitals, and
            <!-- [X number of public health centre] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health?.hospital[3]
                  .value,
              )
            }}
            public health centres.
          </p>
          <p
            class="text-neutral-800 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
          >
            This district is located in
            <!-- [name of province] -->
            {{ injectedPeople?.get()?.country_specific?.location?.province }}
            Province and is supported by a healthcare workforce of
            <!-- [X number of medical workers] -->
            {{
              numberThousandSeparator(
                injectedPeople
                  ?.get()
                  ?.country_specific?.health?.medical_workers?.reduce(
                    (a, b) => a + b.value,
                    0,
                  ),
              )
            }}
            medical workers, including
            <!-- [X number of professionals] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health
                  ?.medical_workers[3].value,
              )
            }}
            professionals,
            <!-- [X number of dentists] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health
                  ?.medical_workers[0].value,
              )
            }}
            dentists,
            <!-- [X number of physicians] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health
                  ?.medical_workers[2].value,
              )
            }}
            physicians,
            <!-- [X number of technical nurses] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health
                  ?.medical_workers[4].value,
              )
            }}
            technical nurses, and
            <!-- [X number of pharmacists] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health
                  ?.medical_workers[1].value,
              )
            }}
            pharmacists, as of
            <!-- [latest_year] -->
            {{ injectedPeople?.get()?.country_specific?.health?.latest_year }}.
          </p>
        </div>

        <!--  -->
        <div class="row gx-3">
          <div class="col-7 mt-0">
            <div
              class="d-flex flex-row border border-2 border-social-denim-blue rounded-3 p-4 py-2 h-100 justify-content-between align-items-center"
            >
              <div>
                <p class="text-social-royal-blue fs-0 fw-semibold lh-120">
                  {{
                    numberThousandSeparator(
                      injectedPeople
                        ?.get()
                        ?.country_specific?.health?.hospital?.reduce(
                          (a, b) => a + b.value,
                          0,
                        ),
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
          <div class="col-5">
            <div
              class="d-flex flex-row justify-content-between border border-2 border-social-denim-blue rounded-3 h-100"
            >
              <div class="pl-3 pr-1">
                <p class="text-social-royal-blue fs-0 fw-semibold">
                  {{
                    numberThousandSeparator(
                      injectedPeople
                        ?.get()
                        ?.country_specific?.health?.medical_workers?.reduce(
                          (a, b) => a + b.value,
                          0,
                        ),
                    )
                  }}
                </p>
                <p class="text-neutral-700 fs-6 fw-medium mb-2">
                  Medical Workers
                </p>
                <p class="text-neutral-700 fw-medium fs-7">
                  Including Dentist, Nurse, Pharmacist, Apoteker.
                </p>
              </div>
              <img
                src="@/assets/images/data-analyzer/people-nurse-circle.png"
                class="mt-auto"
                alt="people nurse"
                height="110px"
              />
            </div>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-purple pl-2 mt-2 mb-2"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Thailand Prevalence of Disability for Ages 18+ by Type and Gender
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing the prevalence of disability in the province in
            {{
              injectedPeople?.get()?.country_specific?.health
                ?.disabled_latest_year
            }}
          </p>
        </div>
        <!--  -->
        <div class="">
          <highchart :options="disabilityChartComp" />
        </div>
        <!--  -->
        <div class="d-flex flex-column gap-3">
          <p
            class="text-neutral-800 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
          >
            Furthermore, in
            <!-- [latest_year] -->
            {{
              injectedPeople?.get()?.country_specific?.health
                ?.disabled_latest_year
            }}, the prevalence of disability in the province reached
            <!-- [X number of disability type] -->
            {{
              injectedPeople?.get()?.country_specific?.health
                ?.disability_by_type_and_gender.length
            }}
            with
            <!-- [X number of women with disability type] -->
            {{
              injectedPeople
                ?.get()
                ?.country_specific?.health?.disability_by_type_and_gender?.reduce(
                  (a, b) => a + b.Female,
                  0,
                )
            }}
            women and
            <!-- [X number of men with disability type] -->
            {{
              injectedPeople
                ?.get()
                ?.country_specific?.health?.disability_by_type_and_gender?.reduce(
                  (a, b) => a + b.Male,
                  0,
                )
            }}
            men affected. The three most common types of disabilities in
            <!-- [name of province] -->
            {{ injectedPeople?.get()?.country_specific?.location?.province }}
            Province are
            <!-- [disability type category_1] -->
            {{
              injectedPeople?.get()?.country_specific?.health
                ?.disability_by_type_and_gender?.[0]?.category
            }},
            <!-- [disability type category_2] -->
            {{
              injectedPeople?.get()?.country_specific?.health
                ?.disability_by_type_and_gender?.[1]?.category
            }}, and
            <!-- [disability type category_3] -->
            {{
              injectedPeople?.get()?.country_specific?.health
                ?.disability_by_type_and_gender?.[2]?.category
            }}. This data is integrated into a Gender Equality, Disability, and
            Social Inclusion (GEDSI) approach, ensuring that NbS interventions
            are inclusive and benefit all members of the community, particularly
            marginalized groups, including people with disabilities.
          </p>
          <p
            class="text-neutral-800 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
          >
            The most common diseases in this province are
            <!-- [disease cause group_1] -->
            {{
              injectedPeople?.get()?.country_specific?.health?.disease?.[0]
                ?.category
            }},
            <!-- [disease cause group_2] -->
            {{
              injectedPeople?.get()?.country_specific?.health?.disease?.[1]
                ?.category
            }}, and
            <!-- [disease cause group_3] -->
            {{
              injectedPeople?.get()?.country_specific?.health?.disease?.[2]
                ?.category
            }}.
          </p>
        </div>
        <!--  -->
        <div class="row g-2">
          <div class="col-6">
            <div class="d-flex flex-column gap-3">
              <div
                class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-purple pl-2 mt-2 mb-2"
              >
                <p class="fs-7 fw-semibold text-black mb-1 lh-150">
                  Thailand Malnutrition Status by Age Group and Type (%)
                </p>
                <p class="fs-8 fw-medium text-text-light-base-second lh-145">
                  Showing the prevalence of obesity among children,
                  disaggregated by age group and malnutrition type.
                </p>
              </div>
              <!-- MALNUTRITION CHART -->
              <div class="">
                <highchart :options="malnutritionChartComp" />
              </div>
            </div>
          </div>
          <div class="col-6">
            <div class="p-3 border border-1 border-social-purple rounded-1">
              <p class="fw-medium fs-7 text-neutral-800 mb-2">
                Top 5 Common Diseases
              </p>

              <div class="d-flex flex-column gap-2">
                <div
                  v-for="(item, index) in injectedPeople
                    ?.get()
                    ?.country_specific?.health?.disease?.slice(0, 5)"
                  :key="`detail-health-disease-${item.category}`"
                  class="d-flex flex-row align-items-center justify-content-between"
                >
                  <div class="row">
                    <div class="col-7">
                      <div class="d-flex flex-row align-items-start gap-2">
                        <div class="mt-1">
                          <div
                            class="bg-social-purple rounded-circle text-center d-flex flex-column align-items-center justify-content-center"
                            style="height: 32px; width: 32px"
                          >
                            <p class="text-white fs-8">{{ index + 1 }}</p>
                          </div>
                        </div>

                        <span class="text-neutral-800 fw-regular fs-8">
                          {{ item.category }}
                        </span>
                      </div>
                    </div>
                    <div class="col-5">
                      <p class="text-neutral-900 fw-semibold fs-8 text-end">
                        {{ numberThousandSeparator(item.value) }} cases ({{
                          (
                            (item.value /
                              Number(
                                injectedPeople
                                  ?.get()
                                  ?.country_specific?.health?.disease?.reduce(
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
        <p
          class="text-neutral-700 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
        >
          The water balance in
          <!-- [name of sub-district] -->
          {{ injectedPeople?.get()?.country_specific?.hhs?.district }}
          Sub-district reflects approximately
          <!-- [X% of water resources and water use] -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.hhs?.balance_of_water,
            ).toFixed(2)
          }}% of available water resources and water use. The water consumption
          is estimated at
          <!-- [X number of per capita water consumption] -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.hhs
                ?.water_consumption_per_capita,
            )
          }}
          liters per person per day. Annual groundwater availability per capita
          is around
          <!-- [X number of usable annual groundwater per capita] -->
          {{
            numberThousandSeparator(
              injectedPeople?.get()?.country_specific?.hhs
                ?.groudwater_availability_per_capita,
            )
          }}
          cubic meters, with groundwater quality scoring
          <!-- [X score] -->
          {{
            injectedPeople?.get()?.country_specific?.hhs?.groundwater_quality
          }}
          on the quality index. Groundwater usage represents approximately
          <!-- [X] -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.hhs
                ?.groundwater_used_vs_usable,
            ).toFixed(2)
          }}% of the usable groundwater supply.
        </p>
        <div class="row g-2">
          <div class="col-20p">
            <div
              class="border border-1 border-secondary-300 rounded-2 h-100 overflow-hidden"
            >
              <div class="position-relative h-100">
                <div
                  class="d-flex flex-column justify-content-between gap-2 p-2 h-100"
                >
                  <span class="text-neutral-800 fs-8 fw-medium">
                    Water Balance (availability vs usage)
                  </span>
                  <span class="text-secondary-700 fs-6 fw-medium">
                    {{
                      Number(
                        injectedPeople?.get()?.country_specific?.hhs
                          ?.balance_of_water,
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
          <div class="col-20p">
            <div
              class="border border-1 border-secondary-300 rounded-2 h-100 overflow-hidden"
            >
              <div class="position-relative h-100">
                <div
                  class="d-flex flex-column justify-content-between gap-2 p-2 h-100"
                >
                  <span class="text-neutral-800 fs-8 fw-medium">
                    Ground Water Quality Score
                  </span>
                  <span class="text-secondary-700 fs-6 fw-medium">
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
          <div class="col-20p">
            <div
              class="border border-1 border-secondary-300 rounded-2 h-100 overflow-hidden"
            >
              <div class="position-relative h-100">
                <div
                  class="d-flex flex-column justify-content-between gap-2 p-2 h-100"
                >
                  <span class="text-neutral-800 fs-8 fw-medium">
                    Percentage of Use of Ground Water
                  </span>
                  <span class="text-secondary-700 fs-6 fw-medium">
                    {{
                      Number(
                        injectedPeople?.get()?.country_specific?.hhs
                          ?.groundwater_used_vs_usable,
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
          <div class="col-20p">
            <div
              class="border border-1 border-secondary-300 rounded-2 h-100 overflow-hidden"
            >
              <div class="position-relative h-100">
                <div
                  class="d-flex flex-column justify-content-between gap-2 p-2 h-100"
                >
                  <span class="text-neutral-800 fs-8 fw-medium">
                    Water Consumption
                  </span>
                  <span class="text-secondary-700 fs-6 fw-medium">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.hhs
                          ?.water_consumption_per_capita,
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
          <div class="col-20p">
            <div
              class="border border-1 border-secondary-300 rounded-2 h-100 overflow-hidden"
            >
              <div class="position-relative h-100">
                <div
                  class="d-flex flex-column justify-content-between gap-2 p-2 h-100"
                >
                  <span class="text-neutral-800 fs-8 fw-medium">
                    Annual Groundwater Availability per capita
                  </span>
                  <span class="text-secondary-700 fs-6 fw-medium">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.hhs
                          ?.annual_stored_water_per_capita,
                      )
                    }}
                    <span class="fs-9">
                      <br />
                      m3/1000 person</span
                    >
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
        <div class="row g-2">
          <div class="col-6">
            <div class="d-flex flex-column gap-3">
              <p
                class="text-neutral-700 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
              >
                The Sub-district has an average annual stored water volume of
                <!-- [X number of per capita average annual stored water] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.annual_stored_water_per_capita,
                  )
                }}
                cubic meters per person per year per capita. In agriculture
                areas, the stored water amounts to approximately
                <!-- [X number of stored water per agriculture area] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.stored_water_per_agricultural_area,
                  )
                }}
                cubic meters per rai. Regarding household water access, around
                <!-- [X percent of household] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.rural_households_access_water,
                  )?.toFixed(2)
                }}% of rural households and
                <!-- [X percent of household] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.urban_households_access_water,
                  )?.toFixed(2)
                }}% of urban households are connected to a piped water supply.
              </p>
              <p
                class="text-neutral-700 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
              >
                In terms of water quality,
                <!-- [X percent of household] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.households_good_quality_water,
                  )?.toFixed(2)
                }}% of households have access to good quality tap water.
                Additionally,
                <!-- [X percent quality of water used in manufacturing] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.manufacturing_water_quality,
                  )?.toFixed(2)
                }}% of the water used in manufacturing and
                <!-- [X percent quality of water used in services] -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.services_water_quality,
                  )?.toFixed(2)
                }}% of the water used in service sectors meet the required
                quality standards.
              </p>
            </div>
          </div>
          <div class="col-6">
            <div class="d-flex flex-column gap-3">
              <div
                class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-purple pl-2 mt-2 mb-2"
              >
                <p class="fs-7 fw-semibold text-black mb-1 lh-150">
                  Thailand Malnutrition Status by Age Group and Type (%)
                </p>
                <p class="fs-8 fw-medium text-text-light-base-second lh-145">
                  Showing the prevalence of obesity among children,
                  disaggregated by age group and malnutrition type.
                </p>
              </div>
              <!-- WATER CHART -->
            </div>
          </div>
          <p class="text-neutral-700 fw-medium fs-8 lh-150 mt-3">
            Flood prone areas account for approximately
            <!-- [X] -->
            {{
              Number(
                injectedPeople?.get()?.country_specific?.hhs
                  ?.flood_prone_area_vs_total_area,
              ).toFixed(2)
            }}% of the total land area in
            <!-- [name of sub-district] -->
            {{ injectedPeople?.get()?.country_specific?.location?.district }}
            District, with urban flood zones covering
            <!-- [X] -->
            {{
              Number(
                injectedPeople?.get()?.country_specific?.hhs
                  ?.urban_area_flood_zone_vs_total_urban_area,
              ).toFixed(2)
            }}% of the urban area. Landslide prone area constitute
            <!-- [X] -->
            {{
              Number(
                injectedPeople?.get()?.country_specific?.hhs
                  ?.landslide_prone_vs_total_area,
              ).toFixed(2)
            }}% of the total sub-dictrict area.
          </p>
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
                Regarding wastewater management,
                <!-- [X]  -->
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.village_with_wastewater_treatment,
                  )?.toFixed(2)
                }}% of villages in the sub-district are equipped with wastewater
                treatment systems. The total volume of solid waste in
                <!-- [name of province]  -->
                {{
                  injectedPeople?.get()?.country_specific?.location?.province
                }}
                Province is approximately
                <!-- [X]  -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.waste_solid_total,
                  )
                }}
                cubic meters, with
                <!-- [X]  -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.waste_solid_in_municipality,
                  )
                }}
                cubic meters located within municipal areas and
                <!-- [X]  -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.waste_solid_outside_municipality,
                  )
                }}
                cubic meters outside municipal boundaries.
              </p>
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
                          ?.village_with_wastewater_treatment,
                      )?.toFixed(2)
                    }}%
                  </span>
                  <span class="text-neutral-800 fw-medium fs-8">
                    of area are equipped with wastewater system
                  </span>
                </div>
                <img
                  src="@/assets/images/data-analyzer/people-toilet.png"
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
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.hhs
                          ?.waste_solid_in_municipality,
                      )
                    }}
                    m³
                  </span>
                  <span class="text-neutral-800 fw-medium fs-8">
                    of solid waste are located within municupal areas
                  </span>
                </div>
                <img
                  src="@/assets/images/data-analyzer/people-solid-waste.png"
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

    <section class="pb-4" :class="isModal ? 'px-4' : ''">
      <div class="d-flex flex-column gap-4">
        <div class="d-flex flex-row align-items-center gap-2">
          <span class="fw-semibold fs-6 text-neutral-1000">
            Annual Usage of Run-off Water per Capita
          </span>
          <Icon
            name="mdi:warning-circle-outline"
            filled
            style="height: 23px; width: 23px"
          />
        </div>

        <div class="row">
          <div class="col-6">
            <p class="text-neutral-700 fw-medium fs-7">
              As of
              <!-- [latest_year] -->
              {{ injectedPeople?.get()?.country_specific?.hhs?.latest_year }},
              the average annual runoff per capita in
              <!-- [name of sub-district] -->
              {{ injectedPeople?.get()?.country_specific?.hhs?.district }}
              Sub-district,
              <!-- [name of district] -->
              {{ injectedPeople?.get()?.country_specific?.location?.district }}
              District,
              <!-- [name of the province] -->
              {{ injectedPeople?.get()?.country_specific?.location?.province }}
              Province, is estimated to be
              <!-- [X cubic meters/person/year]  -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.hhs
                    ?.avg_annual_runoff_per_capita,
                )
              }}
              cubic meters per person per year. This figure reflects the total
              volume of water runoff distributed across the population,
              providing insights into the availability of water resources for
              various uses, such as agriculture, domestic consumption, and
              industry within the region.
            </p>
          </div>
          <div class="col-6">
            <div class="border border-1 border-neutral-700 rounded-3 p-3">
              <div class="d-flex flex-row gap-2">
                <img
                  src="@/assets/images/data-analyzer/people-water-runoff.png"
                  alt="people water runoff"
                  height="130px"
                />
                <div class="d-flex flex-column gap-3 text-center">
                  <p class="fw-medium fs-7 text-neutral-800 text-center">
                    Average Annual Usage of Run-off Water per Capita
                  </p>
                  <p class="fw-semibold fs-5 text-black">
                    {{
                      numberThousandSeparator(
                        injectedPeople?.get()?.country_specific?.hhs
                          ?.avg_annual_runoff_per_capita,
                      )
                    }}
                    m3/person/year
                  </p>
                </div>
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
