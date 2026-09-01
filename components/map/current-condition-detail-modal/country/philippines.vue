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
  PeoplePHDto,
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
    const injectedPeople = inject<TPeopleProvider<PeoplePHDto>>(peopleProvider);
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

    const palColorArr = ["#111729", "#495466", "#97A2B6", "#B4C1D9", "#C1CFE8"];

    return {
      injectedPeople,
      injectedSiteInformation,
      industryColorArr,
      drinkSourceMappingArr,
      waterSourceMappingArr,
      ageColorArr,
      housingColorArr,
      palColorArr,
    };
  },
  computed: {
    // ageDistributionOptionsComp() {
    //   const ageCategory: Record<
    //     string,
    //     Array<{ age_group: string; population: number }>
    //   > = {};

    //   this.injectedPeople
    //     ?.get()
    //     ?.country_specific?.demography?.age_group.forEach((item) => {
    //       if (!Object.keys(ageCategory).includes(item.age_category)) {
    //         ageCategory[item.age_category] = [];
    //       }
    //       ageCategory[item.age_category].push(item);
    //     });

    //   let ind = 0;

    //   const series: SeriesColumnOptions[] = Object.entries(ageCategory).map(
    //     (item, index) => {
    //       const [key, value] = item;

    //       const data: Array<Object> = [];

    //       value.forEach((itemm) => {
    //         data.push({
    //           name: itemm.age_group,
    //           x: ind,
    //           y: itemm.population,
    //         });

    //         ind = ind + 1;
    //       });

    //       return {
    //         name: key,
    //         type: "column",
    //         color: this.ageColorArr[index],
    //         data,
    //       };
    //     },
    //   );

    //   const test = {
    //     chart: {
    //       type: "column",
    //       height: "300",
    //       marginTop: 5,
    //     },
    //     yAxis: {
    //       title: {
    //         text: "Number of Population (in thousand)",
    //         style: {
    //           fontSize: "10px",
    //         },
    //       },
    //     },
    //     xAxis: {
    //       categories: this.injectedPeople
    //         ?.get()
    //         ?.country_specific?.demography?.age_group.map(
    //           (item) => item.age_group,
    //         ),
    //       labels: {
    //         style: {
    //           fontSize: "10px",
    //         },
    //       },
    //       offset: 10,
    //     },
    //     tooltip: {
    //       formatter: function () {
    //         return (
    //           "<b>Age " +
    //           this.x +
    //           "</b><br/>" +
    //           "Number of people: " +
    //           numberThousandSeparator(this.y)
    //         );
    //       },
    //     },
    //     // legend: {
    //     //   enabled: false,
    //     // },
    //     // legend: {
    //     //   labelFormatter: function () {
    //     //     if (this.data.length > 0) {
    //     //       return this.data[0].category;
    //     //     } else {
    //     //       return this.name;
    //     //     }
    //     //   },
    //     // },
    //     title: {
    //       text: undefined,
    //     },
    //     plotOptions: {
    //       column: {
    //         pointWidth: 40,
    //         groupPadding: 0.5,
    //         borderRadius: 0,
    //       },
    //     },
    //     // series: this.injectedPeople
    //     //   ?.get()
    //     //   ?.country_specific?.demography?.age_group.map((item, index) => ({
    //     //     name: item.age_group,
    //     //     type: "column",
    //     //     data: [{ x: index, y: item.population }],
    //     //     color: "#FF925C",
    //     //     enableMouseTracking: false,
    //     //   })),
    //     series,
    //   } as Highcharts.Options;

    //   return test;
    // },

    economicOptionsComp() {
      const gpdArr = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.gdp_chart?.map((item) => ({
          y: Number(item.value),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const giniArr = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.gdp_chart?.map((item) => ({
          y: Number(item.gini_ratio),
          x: new Date(Number(item.year), 0, 1).getTime(),
        }));

      const povArr = this.injectedPeople
        ?.get()
        ?.country_specific?.economy?.gdp_chart?.map((item, index) => ({
          y: Number(item.poverty),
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
          {
            name: "Poverty Line",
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
      // WIP NOT IN API, BANG FATHIR: DI HIDE DULU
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

    palOptionsComp() {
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
          text: "PAL Area",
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
              "</b><br/>Area: " +
              "" +
              numberThousandSeparator(this.y) +
              " ha"
            );
          },
        },
        colors: this.palColorArr,
        series: [
          {
            // name: "Registrations",
            colorByPoint: true,
            innerSize: "75%",
            size: "100%",
            data: this.injectedPeople
              ?.get()
              ?.country_specific?.land_distribution?.agriculture_distribution_private?.map(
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

    nPalOptionsComp() {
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
          text: "Non-PAL Area",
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
              "</b><br/>Area: " +
              "" +
              numberThousandSeparator(this.y) +
              " ha"
            );
          },
        },
        colors: this.palColorArr,
        series: [
          {
            // name: "Registrations",
            colorByPoint: true,
            innerSize: "75%",
            size: "100%",
            data: this.injectedPeople
              ?.get()
              ?.country_specific?.land_distribution?.agriculture_distribution_non_private?.map(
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
        ?.country_specific?.employment?.employment_status_trend_chart?.map(
          (item) => item.employment_rate,
        );
      const underemployment = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.employment_status_trend_chart?.map(
          (item) => item.underemployment_rate,
        );
      const laborForce = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.employment_status_trend_chart?.map(
          (item) => item.labor_force_participation_rate,
        );
      const unemployment = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.employment_status_trend_chart?.map(
          (item) => item.unemployment_rate,
        );
      const year = this.injectedPeople
        ?.get()
        ?.country_specific?.employment?.employment_status_trend_chart?.map(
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

    malnutritionChartComp() {
      const categories = Object.keys(
        this.injectedPeople?.get()?.country_specific?.health
          ?.prevalance_malnutrition || {},
      );

      const overweightArr = Object.values(
        this.injectedPeople?.get()?.country_specific?.health
          ?.prevalance_malnutrition || {},
      ).map((item) => item.Overweight);

      const stuntingArr = Object.values(
        this.injectedPeople?.get()?.country_specific?.health
          ?.prevalance_malnutrition || {},
      ).map((item) => item.Stunting);

      const underweightArr = Object.values(
        this.injectedPeople?.get()?.country_specific?.health
          ?.prevalance_malnutrition || {},
      ).map((item) => item.Underweight);

      const wastingArr = Object.values(
        this.injectedPeople?.get()?.country_specific?.health
          ?.prevalance_malnutrition || {},
      ).map((item) => item.Wasting);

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

        // plotOptions: {
        //   column: {
        //     stacking: "normal",
        //   },
        // },

        xAxis: {
          categories,
        },

        yAxis: {
          title: "Area (in ha)",
        },

        series: [
          {
            name: "Stunting",
            type: "column",
            data: stuntingArr,
            color: "#8797FF",
          },
          {
            name: "Wasting",
            type: "column",
            data: wastingArr,
            color: "#6E81FF",
          },
          {
            name: "Underweight",
            type: "column",
            data: underweightArr,
            color: "#4457D1",
          },
          {
            name: "Overweight",
            type: "column",
            data: overweightArr,
            color: "#33429E",
          },
        ],
      } as Highcharts.Options;

      return temp;
    },

    palChartComp() {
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
            name: "PAL Area",
            type: "column",
            data: [51, 44, 46, 47, 53],
            color: "#677389",
          },
          {
            name: "Non-PAL Area",
            type: "column",
            data: [22, 26, 17, 41, 32],
            color: "#111729",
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
            <!-- [name of region/province] -->
            {{ injectedPeople?.get()?.country_specific?.location?.province }}
            Region/Province, which is home to a population of
            <!-- [X of people] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.population_total,
              )
            }}, encompassing
            <!-- [X total number of households] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.households_total,
              )
            }}
            households, with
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
            females potentially impacted by the project. The population density
            of this region/province is
            <!-- [X people per sq km in density] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.population_density,
              )
            }}
            people/km2 , with an annual population growth rate of
            <!-- [X] -->
            {{
              Number(
                injectedPeople?.get()?.country_specific?.demography
                  ?.population_growth_pct,
              )?.toFixed(2)
            }}%/year.
          </p>
          <br />
          <p class="fw-medium fs-7 lh-150">
            The region has experienced significant migration dynamics, with
            <!-- [X people] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.inter_regional_out_migrants,
              )
            }}
            having migrated out and
            <!-- [X people] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.demography
                  ?.inter_regional_in_migrants,
              )
            }}
            having emigrated in from other countries and/or regions. The net
            migration rate stands at
            <!-- [X] -->
            {{
              (
                ((Number(
                  injectedPeople?.get()?.country_specific?.demography
                    ?.inter_regional_in_migrants,
                ) -
                  Number(
                    injectedPeople?.get()?.country_specific?.demography
                      ?.inter_regional_out_migrants,
                  )) /
                  Number(
                    injectedPeople?.get()?.country_specific?.demography
                      ?.population_total,
                  )) *
                100
              ).toFixed(2)
            }}% indicating potential changes in the overall population that will
            be made a change in population number.
          </p>
        </div>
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
                      ?.households_total,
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
                      ?.population_growth_pct,
                  ).toFixed(2)
                }}% <br />/year</span
              >
            </div>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-orange-primary-darker pl-2 mb-3"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Philippines Population Pyramid (by Age Group and Gender)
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
          The unemployment and underemployment rates in
          <!-- [name of province] -->
          {{ injectedPeople?.get()?.country_specific?.location?.province }} are
          <!-- [X] -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.employment
                ?.unemployment_rate,
            ).toFixed(2)
          }}% and
          <!-- [Y] -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.employment
                ?.underemployment_rate,
            ).toFixed(2)
          }}%, respectively. The labor force participation rate was
          <!-- [Z] -->
          {{
            Number(
              injectedPeople?.get()?.country_specific?.employment
                ?.labor_force_participation_rate,
            ).toFixed(2)
          }}%. The majority of the population was employed in the
          <!-- [most prominent sector in the region] -->
          {{
            injectedPeople?.get()?.country_specific?.employment
              ?.most_prominent_sector
          }}
          sector, primarily working as
          <!-- [most common occupation category in the region] -->
          {{
            injectedPeople?.get()?.country_specific?.employment
              ?.employment_top_10_category[0]
          }}
          as of
          <!-- [last_year] -->
          {{
            injectedPeople?.get()?.country_specific?.employment?.latest_year
          }}.
        </p>
        <!--  -->
        <div class="row g-2">
          <div class="col-3">
            <div
              class="d-flex flex-column justify-content-around border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-tertiary-700 text-center fs-5 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.unemployment_rate,
                  ).toFixed(2)
                }}%
              </span>
              <span class="text-neutral-700 text-center fw-medium fs-7">
                are unemployed
              </span>
            </div>
          </div>
          <div class="col-3">
            <div
              class="d-flex flex-column justify-content-around border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-tertiary-700 text-center fs-5 fw-semibold">
                {{
                  Number(
                    injectedPeople?.get()?.country_specific?.employment
                      ?.underemployment_rate,
                  ).toFixed(2)
                }}% of community
              </span>
              <span class="text-neutral-700 text-center fw-medium fs-7">
                are underemployed
              </span>
            </div>
          </div>
          <div class="col-6">
            <div
              class="d-flex flex-column align-items-center justify-content-around border border-1 border-orange-primary rounded-3 p-3 gap-3 h-100"
            >
              <span class="text-neutral-700 text-center fw-medium fs-7">
                The Majority of Employment Status are
              </span>
              <div class="text-tertiary-700 fs-7 fw-semibold">
                <ol class="pl-2">
                  <li
                    v-for="item in injectedPeople
                      ?.get()
                      ?.country_specific?.employment?.employment_top_10_category?.slice(
                        0,
                        3,
                      )"
                    :key="`detail-employment-status-${item}`"
                  >
                    <span> {{ item }} </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-orange-primary-darker pl-2 mb-3"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Philippines Employment Status Trend (Monthly, 2024)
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
              Within the nearest region of
              <!-- [name of region] -->
              {{}} ,
              <!-- [X number of people] -->
              {{}} employed individuals hold college degrees, while [X number of
              <!-- people] -->
              {{}} are employed with undergraduate qualifications. The majority
              of employed people in this region graduated from [most common
              <!-- highest grade completed by the employed category] -->
              {{}} as of

              <!-- [latest_year] -->
              {{}} .
            </span>
          </div>
          <div class="col-6">
            <div
              class="border border-1 border-orange-primary rounded-3 p-3 gap-1 h-100"
            >
              <div class="row">
                <div class="col-6">
                  <div class="text-center">
                    <span class="text-neutral-700 fs-7 fw-medium">
                      Graduated from School
                    </span>
                    <div class="d-flex flex-row align-items-center mt-3 gap-2">
                      <NbsIconDataAnalyzerPeopleTie
                        filled
                        style="width: auto; height: 48px"
                        class="ms-2 mb-1"
                      />
                      <span class="text-warning-500 fs-6 fw-semibold">
                        <!-- {{
                          numberThousandSeparator(
                            injectedPeople?.get()?.country_specific.education
                              .total_school,
                          )
                        }} -->
                        23 People</span
                      >
                    </div>
                  </div>
                </div>
                <!-- <div class="vr"></div> -->
                <div class="col-6 border-1 border-start border-warning-400">
                  <div class="text-center">
                    <span class="text-neutral-700 fs-7 fw-medium">
                      Graduated from University
                    </span>
                    <div class="d-flex flex-row align-items-center mt-3 gap-2">
                      <NbsIconDataAnalyzerPeopleGraduationHat
                        filled
                        style="width: auto; height: 48px"
                        class="ms-2 mb-1"
                      />
                      <span class="text-warning-500 fs-6 fw-semibold">
                        <!-- {{
                          numberThousandSeparator(
                            injectedPeople?.get()?.country_specific.education
                              .total_university,
                          )
                        }} -->
                        401 People</span
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-dark-yellow pl-2 mb-3"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Philippines Education Infrastructure by School Type (Area in
            Hectares, 2019–2024)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing the education infrastructure in the latest years,
            disaggregated by school year, education level, and region.
          </p>
        </div>
        <!-- LITERACY CHART -->
        <div class="">
          <highchart :options="literacyChartComp" />
        </div>
        <!--  -->
        <p class="text-neutral-700 fw-medium fs-7">
          Meanwhile, in
          <!-- [latest_year] -->
          {{}} , the functional literacy rate in the [name
          <!-- of region] -->
          {{}} region stands at
          <!-- [X % literacy rate for female] -->
          {{}} for female and
          <!-- [Y% literacy rate for male] -->
          {{}} for male. The region's educational infrastructure includes
          <!-- [X number of public senior high schools] -->
          {{}} public senior high schools, and [X number of private senior high
          <!-- schools] -->
          {{}} private senior high schools. This data underscores the potential
          for women and young people in the region to enhance their skills and
          contribute meaningfully to the implementation of Nature-based
          Solutions (NbS).
        </p>
        <!--  -->

        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-dark-yellow pl-2 mb-3"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Philippines Education Infrastructure by School Type (Area in
            Hectares, 2019–2024)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing the education infrastructure in the latest years,
            disaggregated by school year, education level, and region.
          </p>
        </div>

        <!-- FLUCTUATION EDUCATION CHART -->
        <div class="">
          <highchart :options="educationFluctutationChartComp" />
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
        <div class="d-flex flex-column gap-3">
          <div
            class="text-neutral-800 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
          >
            <p>
              In
              <!-- [name of province] -->
              {{ injectedPeople?.get()?.country_specific?.location?.province }},
              the GDP growth rate during
              <!-- [latest_yearperiod] -->
              {{
                injectedPeople?.get()?.country_specific?.economy?.latest_year
              }}
              was approximately
              <!-- [X] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.economy?.gdp_growth,
                ).toFixed(2)
              }}%, contributing
              <!-- [X] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.gdp_contribute_pct,
                ).toFixed(2)
              }}% to the overall GDP in
              <!-- [latest_year] -->
              {{
                injectedPeople?.get()?.country_specific?.economy?.latest_year
              }}. This growth was driven primarily by the

              <!-- [sector category_1] -->
              {{
                injectedPeople?.get()?.country_specific?.economy
                  ?.gdp_sector_category[0]
              }},
              <!-- [sector category_2] -->
              {{
                injectedPeople?.get()?.country_specific?.economy
                  ?.gdp_sector_category[1]
              }}, and
              <!-- [sector category_3] -->
              {{
                injectedPeople?.get()?.country_specific?.economy
                  ?.gdp_sector_category[2]
              }}
              sectors. In
              <!-- [last_year] -->
              {{
                injectedPeople?.get()?.country_specific?.economy?.latest_year
              }}, the Gini Ratio in the province was
              <!-- [X] -->
              {{
                injectedPeople
                  ?.get()
                  ?.country_specific?.economy?.gini_ratio_pct?.toFixed(2)
              }}, indicating an income gap of approximately
              <!-- [X] -->
              {{
                (
                  Number(
                    injectedPeople?.get()?.country_specific?.economy
                      ?.gini_ratio_pct,
                  ) * 100
                ).toFixed(2)
              }}%.
            </p>
            <p>
              Besides, in the broader
              <!-- [name of region] -->
              {{ injectedPeople?.get()?.country_specific?.location?.district }}
              Region, where the province is located, the GDP at current prices
              was recorded at
              <!-- [X PhP] -->
              PHP
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy?.gdp_value,
                )
              }}, with a GDP per capita of
              <!-- [X PhP] -->
              PHP
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy?.gdp_value,
                )
              }}
              in
              <!-- [latest_year] -->
              {{}} . The average income in the region was
              <!-- [X PhP] -->
              PHP
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.average_income,
                )
              }}, while the average expenditure at current prices was
              <!-- [X PhP] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.average_expenditure,
                )
              }}. The region also had a Gini Ratio of
              <!-- [X] -->
              {{
                Number(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.gini_ratio_pct,
                ).toFixed(2)
              }}%, highlighting the level of income inequality. The Consumer
              Price Index (CPI) for
              <!-- [latest_year] -->
              {{
                injectedPeople?.get()?.country_specific?.economy?.latest_year
              }}
              was
              <!-- [X] -->
              {{
                injectedPeople
                  ?.get()
                  ?.country_specific?.economy?.cpi_pct?.toFixed(2)
              }}, reflecting the inflation rate.
            </p>
            <p>
              Additionally, the poverty incidence among families in
              <!-- [name of province] -->
              {{
                injectedPeople?.get()?.country_specific?.economy?.latest_year
              }}
              was estimated at
              <!-- [X] -->
              {{
                injectedPeople
                  ?.get()
                  ?.country_specific?.economy?.poverty_incidence_families_pct?.toFixed(
                    2,
                  )
              }}%, with a poverty threshold of
              <!-- [X PhP poverty threshold] -->
              PhP
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.economy
                    ?.poverty_per_capita_php,
                )
              }}
              per capita. This indicates the severity of poverty at
              approximately
              <!-- [X] -->
              {{
                injectedPeople
                  ?.get()
                  ?.country_specific?.economy?.poverty_severity_pct?.toFixed(2)
              }}%. These economic indicators provide crucial context for
              understanding income distribution and the overall economic
              well-being in the region.
            </p>
          </div>
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mt-2 mb-2"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Philippine GDP per Capita, Net Income, and Gini Ratio (Current
            Prices, 1950–2020)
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
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mt-2 mb-2"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Philippines GDP Distribution by Economic Sector (Percentage,
            1839–2016)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Showing total distribution of GDP by sector (17)
          </p>
        </div>
        <!--  -->
        <div class="">
          <highchart :options="distributionGDPChartComp" />
        </div>
        <!--  -->
        <div class="row g-2">
          <div class="col-8">
            <div
              class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-green pl-2 mt-2 mb-2"
            >
              <p class="fs-7 fw-semibold text-black mb-1 lh-150">
                Philippines Top 5 Industries Contributing to GDP (by Sector)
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
                  <!-- <div
                v-for="(item, index) in injectedPeople?.get()?.country_specific
                  .economy.industries"
                :key="`industry-list-legend-${item.industry}`"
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
                  {{ item.industry }}
                </span>
              </div> -->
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
                          PhP
                          {{
                            numberThousandSeparator(
                              injectedPeople?.get()?.country_specific?.economy
                                ?.average_income,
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
                          PhP
                          {{
                            numberThousandSeparator(
                              injectedPeople?.get()?.country_specific?.economy
                                ?.gdp_current_price_per_capita,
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
                            )?.toFixed(2)
                          }}%/year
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
            <!-- [name of region] -->
            {{ injectedPeople?.get()?.country_specific?.health?.region }}
            Region, there are a total of
            <!-- [X number of all health facilities] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health?.hospital_total,
              )
            }}
            health facilities, which includes
            <!-- [X number of private hospitals] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health
                  ?.hospital_private,
              )
            }}
            private hospitals and
            <!-- [X number of government hospitals] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health
                  ?.hospital_government,
              )
            }}
            government hospitals. The region is served by a healthcare workforce
            of
            <!-- [X number of medical workers] -->
            {{
              numberThousandSeparator(
                Number(
                  injectedPeople?.get()?.country_specific?.health
                    ?.medical_doctors,
                ) +
                  Number(
                    injectedPeople?.get()?.country_specific?.health
                      ?.medical_dentists,
                  ) +
                  Number(
                    injectedPeople?.get()?.country_specific?.health
                      ?.medical_midwives,
                  ) +
                  Number(
                    injectedPeople?.get()?.country_specific?.health
                      ?.medical_nurses,
                  ),
              )
            }}
            medical professionals, comprising
            <!-- [X number of doctors] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health
                  ?.medical_doctors,
              )
            }}
            doctors,
            <!-- [X number of dentists] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health
                  ?.medical_dentists,
              )
            }}
            dentists,
            <!-- [X number of midwives] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health
                  ?.medical_midwives,
              )
            }}
            midwives, and
            <!-- [X number of nurses] -->
            {{
              numberThousandSeparator(
                injectedPeople?.get()?.country_specific?.health?.medical_nurses,
              )
            }}
            nurses, as of
            <!-- [latest_year] -->
            {{ injectedPeople?.get()?.country_specific?.health?.latest_year }} .
          </p>
          <p
            class="text-neutral-800 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
          >
            Furthermore, in
            <!-- [latest_year] -->
            {{ injectedPeople?.get()?.country_specific?.health?.latest_year }},
            the prevalence of underweight children under 5 years old reached
            <!-- [X percentage of underweight] -->
            {{
              injectedPeople
                ?.get()
                ?.country_specific?.health?.prevalance_malnutrition?.[
                  "0-5"
                ]?.Underweight?.toFixed(2)
            }}%, while stunting affected
            <!-- [X percentage of stunting] -->
            {{
              injectedPeople
                ?.get()
                ?.country_specific?.health?.prevalance_malnutrition?.[
                  "0-5"
                ]?.Stunting?.toFixed(2)
            }}% of children in

            <!-- [state/country] -->
            {{ injectedPeople?.get()?.country_specific?.location?.country }}.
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
                      injectedPeople?.get()?.country_specific?.health
                        ?.hospital_total,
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
            <div class="row g-3">
              <div class="col-12">
                <div
                  class="d-flex flex-row justify-content-between border border-2 border-social-denim-blue rounded-3 h-100"
                >
                  <div class="py-2 pl-3 pr-1">
                    <p class="text-social-royal-blue fs-3 fw-semibold">
                      {{
                        numberThousandSeparator(
                          Number(
                            injectedPeople?.get()?.country_specific?.health
                              ?.medical_midwives,
                          ) +
                            Number(
                              injectedPeople?.get()?.country_specific?.health
                                ?.medical_nurses,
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
                    width="60px"
                  />
                </div>
              </div>
              <div class="col-12">
                <div
                  class="d-flex flex-row justify-content-between border border-2 border-social-denim-blue rounded-3 h-100"
                >
                  <div class="py-2 pl-3 pr-1">
                    <p class="text-social-royal-blue fs-3 fw-semibold">
                      {{
                        numberThousandSeparator(
                          Number(
                            injectedPeople?.get()?.country_specific?.health
                              ?.medical_midwives,
                          ) +
                            Number(
                              injectedPeople?.get()?.country_specific?.health
                                ?.medical_nurses,
                            ),
                        )
                      }}
                    </p>
                    <p class="text-neutral-700 fs-6 fw-medium">Doctors</p>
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
        </div>
        <!--  -->
        <div
          class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-purple pl-2 mt-2 mb-2"
        >
          <p class="fs-7 fw-semibold text-black mb-1 lh-150">
            Philippines Prevalence of Malnutrition by Age Group and Type
            (Percentage)
          </p>
          <p class="fs-8 fw-medium text-text-light-base-second lh-145">
            Show the prevalence of obesity among children and teenager,
            disaggregated by age group and malnutrition type
          </p>
        </div>
        <!--  -->
        <div class="">
          <highchart :options="malnutritionChartComp" />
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
            <p
              class="text-neutral-700 fw-medium fs-8 lh-150 d-flex flex-column gap-3"
            >
              The three primary sources of water supply in
              <!-- [name of region] -->
              {{ injectedPeople?.get()?.country_specific?.hhs?.region }} Region
              are
              <!-- [water supply category_1] -->
              {{
                injectedPeople?.get()?.country_specific?.hhs
                  ?.drinking_water_supply?.[0]?.category
              }},
              <!-- [water supply category_2] -->
              {{
                injectedPeople?.get()?.country_specific?.hhs
                  ?.drinking_water_supply?.[1]?.category
              }}, and
              <!-- [water supply category_3] -->
              {{
                injectedPeople?.get()?.country_specific?.hhs
                  ?.drinking_water_supply?.[2]?.category
              }}, serving
              <!-- [X number of household for water supply category_1] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.hhs
                    ?.drinking_water_supply?.[0]?.value,
                )
              }}
              households,
              <!-- [Y number of household for water supply category_2] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.hhs
                    ?.drinking_water_supply?.[1]?.value,
                )
              }}
              households, and
              <!-- [Z number of household for water supply category_3] -->
              {{
                numberThousandSeparator(
                  injectedPeople?.get()?.country_specific?.hhs
                    ?.drinking_water_supply?.[2]?.value,
                )
              }}
              households, respectively.
            </p>
          </div>
          <div class="col-6">
            <div class="d-flex flex-column gap-2">
              <div class="d-flex flex-column gap-3 mb-3">
                <div
                  class="border border-5 border-end-0 border-top-0 border-bottom-0 border-social-royal-blue pl-2 mt-2 mb-2"
                >
                  <p class="fs-7 fw-semibold text-black mb-1 lh-150">
                    Top 3 Drinking Water Source in
                    {{
                      injectedPeople?.get()?.country_specific?.location
                        ?.province
                    }}
                  </p>
                </div>
                <div
                  v-for="item in injectedPeople
                    ?.get()
                    ?.country_specific?.hhs?.drinking_water_supply?.slice(0, 3)"
                  :key="`detail-drink-source-${item.category}`"
                  class="d-flex flex-row justify-content-between align-items-center"
                >
                  <div class="d-flex flex-row align-items-center gap-3">
                    <img
                      src="assets/images/data-analyzer/drink-source/Air Isi Ulang.png"
                      alt="air"
                      width="60px"
                    />
                    <!-- <img
              :src="
                drinkSourceMappingArr.find(
                  (itemArr) => itemArr.label === item.source,
                )?.url
              "
              :alt="`${item.source}`"
              width="60px"
            /> -->
                    <div>
                      <p class="fw-semibold fs-9 text-neutral-700 mb-1">
                        {{ item.category }}
                      </p>
                    </div>
                  </div>
                  <div class="rounded-3 p-2 bg-social-light-blue text-center">
                    <span class="fw-medium fw-8 text-secondary-500">
                      {{
                        Number(
                          (item.value /
                            Number(
                              injectedPeople
                                ?.get()
                                ?.country_specific?.hhs?.drinking_water_supply?.reduce(
                                  (a, b) => a + b.value,
                                  0,
                                ),
                            )) *
                            100,
                        )?.toFixed(2)
                      }}%
                    </span>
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
          src="@/assets/images/data-analyzer/people-background-sewage-wide-left.png"
          alt="people background sewage"
          width="100%"
        />
        <div class="bg-secondary-600 p-3 pb-5 text-white">
          <div class="text-left pt-2 mb-4">
            <p class="fw-semibold fs-6 mb-3">Wastewater</p>
          </div>
          <div class="row g-3">
            <div class="col-5">
              <p class="fw-medium fs-8">
                Besides, in
                <!-- [name of region] -->
                {{ injectedPeople?.get()?.country_specific?.hhs?.region }}, the
                management of household wastewater shows that the majority of
                wastewater is disposed of through
                <!-- [toilet facility category_1] -->
                {{
                  injectedPeople?.get()?.country_specific?.hhs?.wastewater?.[0]
                    ?.category
                }}
                used by
                <!-- [X number of households] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.wastewater?.[0]?.value,
                  )
                }}
                households. The remaining wastewater is managed through
                <!-- [toilet facility category_2] -->
                {{
                  injectedPeople?.get()?.country_specific?.hhs?.wastewater?.[1]
                    ?.category
                }}
                in
                <!-- [Y number of households] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.wastewater?.[1]?.value,
                  )
                }}
                households,
                <!-- [toilet facility category_3] -->
                {{
                  injectedPeople?.get()?.country_specific?.hhs?.wastewater?.[2]
                    ?.category
                }}
                in
                <!-- [Z number of households] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.wastewater?.[2]?.value,
                  )
                }}
                households, and
                <!-- [toilet facility category_4] -->
                {{
                  injectedPeople?.get()?.country_specific?.hhs?.wastewater?.[3]
                    ?.category
                }}
                in
                <!-- [W number of households] -->
                {{
                  numberThousandSeparator(
                    injectedPeople?.get()?.country_specific?.hhs
                      ?.wastewater?.[3]?.value,
                  )
                }}
                households.
              </p>
            </div>
            <div class="col-7">
              <div class="rounded-3 bg-white row g-0 p-3">
                <div class="d-flex flex-column gap-3">
                  <p class="fw-medium fs7 text-neutral-800">
                    5 Most Used Households Wastewater Management
                  </p>
                  <ol class="text-neutral-800 fw-regular fs7 pl-3">
                    <li
                      v-for="item in injectedPeople
                        ?.get()
                        ?.country_specific?.hhs?.wastewater?.slice(0, 5)"
                      :key="`detail-wastewater-${item.category}`"
                    >
                      <div class="row mb-2">
                        <div class="col-6">
                          <span
                            class="text-neutral-800 fw-regular fs7 text-start"
                          >
                            {{ item.category }}
                          </span>
                        </div>
                        <div class="col-6">
                          <span
                            class="text-secondary-500 fw-medium fs7 text-start"
                          >
                            {{ numberThousandSeparator(item.value) }} Households
                          </span>
                        </div>
                      </div>
                    </li>
                  </ol>
                </div>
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
            Cumulative Land Distribution
          </span>
          <Icon
            name="mdi:warning-circle-outline"
            filled
            style="height: 23px; width: 23px"
          />
        </div>

        <p class="text-neutral-700 fw-medium fs-7">
          In
          <!-- [latest_year] -->
          {{
            injectedPeople?.get()?.country_specific?.land_distribution
              ?.latest_year
          }}, the total net area of land distributed in the
          <!-- [name of region] -->
          {{
            injectedPeople?.get()?.country_specific?.land_distribution?.region
          }}

          Region amounted to
          <!-- [X sub total area of PAL] -->
          {{
            injectedPeople?.get()?.country_specific?.land_distribution
              ?.land_distribution_private_agriculture
          }}
          hectares for Private Agricultural Lands (PAL) and
          <!-- [Y sub total area of Non-PAL] -->
          {{
            injectedPeople?.get()?.country_specific?.land_distribution
              ?.land_distribution_non_private_agriculture
          }}
          hectares for Non-Private Agricultural Lands (Non-PAL).
        </p>

        <div class="p-4 rounded-2 border border-1 border-neutral-900">
          <div class="d-flex flex-column gap-5">
            <div
              class="border border-5 border-end-0 border-top-0 border-bottom-0 border-neutral-800 pl-2 mt-2 mb-2"
            >
              <p class="fs-7 fw-semibold text-black mb-1 lh-150">
                Distribution of Private Agricultural Land (PAL) and Non-Private
                Agricultural Land (Non-PAL) in Philippine
              </p>
              <p class="fs-8 fw-medium text-text-light-base-second lh-145">
                Showing the distribution of five modes of acquisition of private
                lands and the ownership of non-private lands, with highlighting
                the total area in the graph.
              </p>
            </div>

            <div class="row">
              <div class="col-4">
                <div class="">
                  <highchart :options="palOptionsComp" />
                </div>
              </div>
              <div class="col-8">
                <p class="fw-semibold fs-7 text-light-base-main mb-3">
                  Distribution of Private Agricultural Land (PAL) Area
                </p>
                <div class="d-flex flex-column gap-2">
                  <div
                    v-for="(item, index) in injectedPeople?.get()
                      ?.country_specific?.land_distribution
                      ?.agriculture_distribution_private"
                    :key="`industry-list-legend-${item.category}`"
                    class="row"
                  >
                    <div class="col-6">
                      <div class="d-flex flex-row align-items-start gap-2">
                        <div
                          class="rounded-1"
                          :style="{
                            height: '16px',
                            width: '16px',
                            'aspect-ratio': 1 / 1,
                            'background-color': palColorArr[index],
                          }"
                        ></div>
                        <span class="text-neutral-600 fw-medium fs-8">
                          {{ item.category }}
                        </span>
                      </div>
                    </div>
                    <div class="col-6">
                      <p class="fw-regular fs-7 text-base-900 text-end">
                        {{ numberThousandSeparator(item.value) }} ha
                        <span class="fw-bold fs-7">
                          ({{ Number(item.pct)?.toFixed(2) }}%)
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="row">
              <div class="col-4">
                <div class="">
                  <highchart :options="nPalOptionsComp" />
                </div>
              </div>
              <div class="col-8">
                <p class="fw-semibold fs-7 text-light-base-main mb-3">
                  Non-Private Agricultural Land (Non-PAL) Area
                </p>
                <div class="d-flex flex-column gap-2">
                  <div
                    v-for="(item, index) in injectedPeople?.get()
                      ?.country_specific?.land_distribution
                      ?.agriculture_distribution_non_private"
                    :key="`industry-list-legend-${item.category}`"
                    class="row"
                  >
                    <div class="col-6">
                      <div class="d-flex flex-row align-items-start gap-2">
                        <div
                          class="rounded-1"
                          :style="{
                            height: '16px',
                            width: '16px',
                            'aspect-ratio': 1 / 1,
                            'background-color': palColorArr[index],
                          }"
                        ></div>
                        <span class="text-neutral-600 fw-medium fs-8">
                          {{ item.category }}
                        </span>
                      </div>
                    </div>
                    <div class="col-6">
                      <p class="fw-regular fs-7 text-base-900 text-end">
                        {{ numberThousandSeparator(item.value) }} ha
                        <span class="fw-bold fs-7">
                          ({{ Number(item.pct)?.toFixed(2) }}%)
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- PAL CHART -->
            <!-- <div class="">
              <highchart :options="palChartComp" />
            </div> -->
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
