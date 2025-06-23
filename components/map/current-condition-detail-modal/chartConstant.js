import * as echarts from "echarts/core";

export const HISTORICAL_DEFORESTATION_CHART_OPTION = (arr) => ({
  emphasis: {
    disabled: true,
  },
  cursor: "default",
  padding: 0,
  grid: {
    containLabel: true,
    left: 40,
    top: 10,
    right: 0,
    bottom: 0,
  },
  xAxis: {
    axisLabel: {
      fontSize: 10,
      color: "rgba(26, 32, 44, 1)",
    },
    type: "category",
    data: [
      "2011",
      "2012",
      "2013",
      "2014",
      "2015",
      "2016",
      "2017",
      "2018",
      "2019",
      "2020",
    ],
    axisLine: {
      show: true,
      lineStyle: {
        color: "rgba(26, 32, 44, 1)",
      },
    },
  },
  yAxis: {
    name: "Deforestation Area (ha)",
    nameLocation: "middle",
    nameGap: 40,
    nameTextStyle: {
      color: "rgba(26, 32, 44, 1)",
      fontSize: 10,
      fontFamily: "Poppins",
      fontWeight: 500,
    },
    axisLabel: {
      color: "rgba(26, 32, 44, 1)",
      fontSize: 10,
    },
    axisLine: {
      show: true,
      lineStyle: {
        color: "rgba(26, 32, 44, 1)",
      },
    },
    type: "value",
  },
  series: [
    {
      data: arr,
      type: "bar",
      itemStyle: {
        color: "rgba(26, 32, 44, 1)",
        borderRadius: [50, 50, 0, 0],
      },
      barWidth: "40%",
    },
  ],
});

export const TEMPERATURE_CHART_OPTION = (arr, title) => ({
  emphasis: {
    disabled: true,
  },
  cursor: "default",
  padding: 0,
  grid: {
    containLabel: true,
    left: 30,
    top: 10,
    right: 0,
    bottom: 0,
  },
  xAxis: {
    axisLabel: {
      fontSize: 10,
      color: "rgba(113, 125, 150, 1)",
    },
    type: "category",
    data: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    axisLine: {
      show: true,
      lineStyle: {
        color: "rgba(26, 32, 44, 1)",
      },
    },
  },
  yAxis: {
    name: `${title} (C)`,
    nameLocation: "middle",
    nameGap: 40,
    nameTextStyle: {
      color: "rgba(26, 32, 44, 1)",
      fontSize: 10,
      fontFamily: "Poppins",
      fontWeight: 500,
    },
    axisLabel: {
      color: "rgba(113, 125, 150, 1)",
      fontSize: 10,
    },
    axisLine: {
      show: true,
      lineStyle: {
        color: "rgba(26, 32, 44, 1)",
      },
    },
    type: "value",
  },
  series: [
    {
      data: arr,
      type: "bar",
      itemStyle: {
        color: "rgba(69, 145, 197, 1)",
        borderRadius: [50, 50, 0, 0],
      },
      barWidth: "40%",
    },
  ],
});

export const PRECIPITATION_CHART_OPTION = (arr, title) => ({
  emphasis: {
    disabled: true,
  },
  cursor: "default",
  padding: 0,
  grid: {
    containLabel: true,
    left: 30,
    top: 10,
    right: 0,
    bottom: 0,
  },
  xAxis: {
    axisLabel: {
      fontSize: 10,
      color: "rgba(113, 125, 150, 1)",
    },
    type: "category",
    data: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    axisLine: {
      show: true,
      lineStyle: {
        color: "rgba(26, 32, 44, 1)",
      },
    },
  },
  yAxis: {
    name: `${title} (mm)`,
    nameLocation: "middle",
    nameGap: 40,
    nameTextStyle: {
      color: "rgba(26, 32, 44, 1)",
      fontSize: 10,
      fontFamily: "Poppins",
      fontWeight: 500,
    },
    axisLabel: {
      color: "rgba(113, 125, 150, 1)",
      fontSize: 10,
    },
    axisLine: {
      show: true,
      lineStyle: {
        color: "rgba(26, 32, 44, 1)",
      },
    },
    type: "value",
  },
  series: [
    {
      data: arr,
      type: "bar",
      itemStyle: {
        color: "rgba(18, 94, 146, 1)",
        borderRadius: [50, 50, 0, 0],
      },
      barWidth: "40%",
    },
  ],
});

export const CARBON_STORAGE_CHART_OPTION = (
  aboveGroundBiomass,
  soilOrganicCarbon,
  belowGroundBiomass,
) => ({
  title: {
    show: false,
  },
  legend: {
    selectedMode: false,
    orient: "vertical",
    textStyle: {
      fontSize: 11,
      fontFamily: "Poppins",
    },
    bottom: 0,
    icon: "circle",
  },
  series: [
    {
      type: "pie",
      radius: ["60%", "70%"],
      center: ["50%", "50%"],
      avoidLabelOverlap: false,
      startAngle: 330,
      cursor: "default",
      data: [
        {
          value: aboveGroundBiomass,
          name: "Above Ground Biomass",
          label: { show: false },
          itemStyle: {
            color: "rgba(13, 70, 110, 1)",
            backgroundColor: "rgba(156, 192, 43)",
          },
        },
        {
          value: soilOrganicCarbon,
          name: "Soil Organic Carbon",
          label: { show: false },
          itemStyle: {
            color: "rgba(22, 117, 183, 1)",
          },
        },
        {
          value: belowGroundBiomass,
          name: "Below Ground Biomass",
          label: { show: false },
          itemStyle: {
            color: "rgba(208, 227, 241, 1)",
          },
        },
      ],
    },
  ],
});

export const BURNED_AREA_CHART_OPTION = (arr, title) => ({
  emphasis: {
    disabled: true,
  },
  cursor: "default",
  padding: 0,
  grid: {
    show: false,
    containLabel: true,
    left: 30,
    top: 10,
    right: 0,
    bottom: 0,
  },
  xAxis: {
    axisLabel: {
      fontSize: 10,
      color: "rgba(113, 125, 150, 1)",
    },
    type: "category",
    data: [
      "2011",
      "2012",
      "2013",
      "2014",
      "2015",
      "2016",
      "2017",
      "2018",
      "2019",
      "2020",
    ],
    axisLine: {
      show: true,
      lineStyle: {
        color: "rgba(26, 32, 44, 1)",
      },
    },
  },
  yAxis: {
    name: `${title} (ha)`,
    nameLocation: "middle",
    nameGap: 40,
    nameTextStyle: {
      color: "rgba(26, 32, 44, 1)",
      fontSize: 10,
      fontFamily: "Poppins",
      fontWeight: 500,
    },
    axisLabel: {
      color: "rgba(113, 125, 150, 1)",
      fontSize: 10,
    },
    axisLine: {
      show: true,
      lineStyle: {
        color: "rgba(26, 32, 44, 1)",
      },
    },
    type: "value",
  },
  series: [
    {
      data: arr,
      type: "bar",
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0.1, color: "rgba(172, 26, 19, 1)" },
          { offset: 0.8, color: "rgba(219, 34, 34, 1)" },
        ]),
        borderRadius: [50, 50, 0, 0],
      },
      barWidth: "40%",
    },
  ],
});

export const GENDER_PROPORTION_CHART_OPTION = (arr, title) => ({
  title: {
    text: arr[2].toLocaleString(),
    subtext: title,
    left: "center",
    top: "38%",
    itemGap: 0,
    textStyle: {
      fontSize: 16,
      color: "white",
    },
    subtextStyle: {
      fontSize: 12,
      color: "white",
    },
  },
  legend: {
    show: false,
  },
  series: [
    {
      type: "pie",
      radius: ["60%", "70%"],
      center: ["50%", "50%"],
      avoidLabelOverlap: false,
      startAngle: 330,
      cursor: "default",
      data: [
        {
          value: arr[0],
          name: "Male",
          label: { show: false },
          itemStyle: {
            color: "rgba(250, 211, 170, 1)",
          },
        },
        {
          value: arr[1],
          name: "Female",
          label: { show: false },
          itemStyle: {
            color: "rgba(255, 248, 253, 1)",
          },
        },
      ],
    },
  ],
});

export const AGE_GROUP_OPTION = (arr) => ({
  emphasis: {
    disabled: true,
  },
  cursor: "default",
  padding: 0,
  grid: {
    containLabel: true,
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
  },
  xAxis: {
    type: "category",
    data: ["0-15", "15-40", "40-60"],
    axisLabel: {
      fontSize: 12,
      fontWeight: "bold",
      fontFamily: "Poppins",
      color: "rgba(255, 255, 255, 1)",
    },
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  },
  yAxis: {
    nameLocation: "middle",
    scale: true,
    axisLabel: {
      show: false,
    },
    type: "value",
    axisLine: {
      lineStyle: {
        color: "rgba(255, 255, 255, 1)",
      },
    },
  },
  color: ["rgba(250, 211, 170, 1)"],
  series: [
    {
      data: arr,
      type: "bar",
      barWidth: "40%",
    },
  ],
});

export const WATER_OPTION = {
  emphasis: {
    disabled: true,
  },
  cursor: "default",
  padding: 10,
  grid: {
    show: false,
    containLabel: true,
    top: 0,
    left: -120,
    bottom: 0,
    right: 0,
  },
  xAxis: {
    show: true,

    axisTick: { show: false },
    axisLine: { show: false },
    axisLabel: { show: false },
    splitLine: { show: false },

    data: [0],
  },
  yAxis: {
    max: 100,
    show: true,
    splitLine: { show: false },

    axisLabel: { show: false },
    axisLine: { show: false },
  },
  // colorBy: "data",
  series: [
    {
      barWidth: "25%",
      type: "pictorialBar",
      symbolClip: true,
      symbolBoundingData: 100,
      symbol:
        "path://M67.7821 43.6043C67.3206 42.6531 66.8667 41.7001 66.4222 40.7489C63.2505 33.964 60.5062 27.7956 58.2083 21.44C56.0541 15.4796 54.2914 9.35467 52.9391 2.40527H52.8143C50.8606 12.4427 48.0538 20.7573 44.4415 29.3443C42.8868 33.0431 41.1808 36.7911 39.3311 40.7489C38.8867 41.7001 38.4328 42.6512 37.9713 43.6043C33.3924 53.0479 27.9946 62.4859 21.8252 71.2014C24.0985 71.6572 26.6707 71.92 29.6571 71.92C51.2577 71.92 51.2577 58.0988 72.8583 58.0988C73.7964 58.0988 74.691 58.1252 75.5497 58.1744C72.7449 53.3845 70.1519 48.4963 67.7821 43.6043Z M103.371 109.398C93.1461 105.529 89.1309 97.6836 72.8581 97.6836C51.2574 97.6836 51.2574 111.505 29.6568 111.505C16.0678 111.505 11.0274 106.034 3.77805 101.976C2.58464 106.694 1.94727 111.577 1.94727 116.278C1.94727 119.602 2.2669 122.853 2.8759 125.999C2.91751 126.213 2.96101 126.429 3.00451 126.64C4.52323 133.989 7.62686 140.757 11.9409 146.573C21.2197 159.086 36.1005 167.196 52.8764 167.196C70.5015 167.196 86.0367 158.245 95.1793 144.639C98.7841 139.274 101.396 133.187 102.748 126.64C102.792 126.427 102.835 126.213 102.877 125.999C103.486 122.853 103.806 119.602 103.806 116.278C103.806 114.014 103.658 111.707 103.371 109.396V109.398Z M29.659 71.9218C26.6746 71.9218 24.1024 71.6571 21.8271 71.2033C19.3552 74.6959 16.7603 78.0732 14.0463 81.2879C13.5205 81.9082 13.008 82.5417 12.5105 83.1865C12.1077 83.7103 11.7124 84.2511 11.3304 84.8052C7.95439 89.6839 5.37275 95.6841 3.78027 101.979C11.0278 106.037 16.0681 111.508 29.659 111.508C51.2597 111.508 51.2597 97.6866 72.8603 97.6866C89.1331 97.6866 93.1465 105.53 103.373 109.401C102.27 100.516 99.1154 91.5787 94.4269 84.8052C94.0429 84.2511 93.6495 83.7103 93.2467 83.1865C92.7493 82.5417 92.2386 81.9082 91.711 81.2879C85.7287 74.2043 80.331 66.3378 75.5516 58.1762C74.693 58.1271 73.7965 58.1006 72.8603 58.1006C51.2597 58.1006 51.2597 71.9218 29.659 71.9218Z",
      data: [
        {
          value: 100,
          name: "Surface Other",
          id: "test",

          label: {
            show: true,
            offset: [70, -50],
            formatter: "{percent|20%} \n {name|{b}}",
            align: "left",
            verticalAlign: "middle",
            padding: 5,
            rich: {
              percent: {
                fontFamily: "Poppins",
                fontSize: 20,
                fontWeight: 600,
                padding: [0, 0, 5, 5],
              },
              name: {
                fontFamily: "Poppins",
                fontSize: 12,
                fontWeight: 300,
              },
            },
          },
          labelLine: {
            show: true,
          },
          itemStyle: {
            color: "rgba(18, 94, 146, 1)",
            borderWidth: 10,
            borderJoin: "miter",
            borderColor: "#FFFFFF",
          },
        },
        {
          value: 80,
          name: "River Water",
          id: "test",

          label: {
            show: true,
            offset: [70, 0],
            formatter: "{percent|30%} \n {name|{b}}",
            align: "left",
            verticalAlign: "middle",
            padding: 5,
            rich: {
              percent: {
                fontFamily: "Poppins",
                fontSize: 20,
                fontWeight: 600,
                padding: [0, 0, 5, 5],
              },
              name: {
                fontFamily: "Poppins",
                fontSize: 12,
                fontWeight: 300,
              },
            },
          },
          labelLine: {
            show: true,
          },
          itemStyle: {
            color: "rgba(69, 145, 197, 1)",
            borderWidth: 10,
            borderJoin: "miter",
            borderColor: "#FFFFFF",
          },
        },
        {
          value: 50,
          name: "Ground Water",
          id: "test",

          label: {
            show: true,
            offset: [70, 50],
            formatter: "{percent|50%} \n {name|{b}}",
            align: "left",
            verticalAlign: "middle",
            padding: 5,
            rich: {
              percent: {
                fontFamily: "Poppins",
                fontSize: 20,
                fontWeight: 600,
                padding: [0, 0, 5, 5],
              },
              name: {
                fontFamily: "Poppins",
                fontSize: 12,
                fontWeight: 300,
              },
            },
          },
          labelLine: {
            show: true,
          },
          itemStyle: {
            color: "rgba(162, 200, 226, 1)",
            borderWidth: 10,
            borderJoin: "miter",
            borderColor: "#FFFFFF",
          },
        },
      ],
    },
  ],
};

export const ECONOMIC_OPTION = {
  grid: {
    left: "3%",
    right: "4%",
    bottom: "3%",
    top: "3%",
    containLabel: true,
  },
  xAxis: {
    type: "value",
    boundaryGap: [0, 0.01],
    axisLabel: {
      fontFamily: "Poppins",
      fontSize: 12,
      formatter: "{value}%",

      color: "#FFF",
    },
  },
  yAxis: {
    type: "category",
    data: [
      "other services",
      "health",
      "education",
      "government administration-security-social security",
      "company service",
      "real estate",
      "finance and insurance",
      "accommodation",
      "transportation and warehouse",
      "large and small trading",
      "construction",
      "water, waste, and recyclinge industry",
      "electricity and gas",
      "processing industry",
      "mining",
      "agriculture, forestry, and fishery",
    ],
    axisLabel: {
      fontFamily: "Poppins",
      fontSize: 12,
      width: 130,
      overflow: "break",
      lineHeight: 18,
      color: "#FFF",
    },
  },
  series: [
    {
      name: "2023",
      type: "bar",
      data: [50, 60, 70, 80, 10, 20, 30, 40, 50, 60, 30, 80, 70, 50, 60, 90],
      itemStyle: {
        color: "rgba(243, 145, 42, 1)",
      },
    },
    {
      name: "2022",
      type: "bar",
      data: [50, 60, 70, 80, 30, 80, 70, 40, 50, 60, 10, 20, 30, 30, 40, 50],
      itemStyle: {
        color: "rgba(248, 189, 127, 1)",
      },
    },
  ],
};
