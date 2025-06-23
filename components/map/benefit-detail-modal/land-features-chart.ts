import Highcharts from "highcharts";

interface LandFeaturesData {
  avoidanceDeforestation: { desc: string; value: number };
  ecosystemRestoration: { desc: string; value: number };
  total: { desc: string; value: number };
}

export const initLandFeaturesChart = (data: LandFeaturesData) => {
  const { avoidanceDeforestation, ecosystemRestoration, total } = data;
  // eslint-disable-next-line import/no-named-as-default-member
  return Highcharts.chart({
    accessibility: { enabled: false },
    chart: {
      renderTo: "initLandFeaturesChartDetail",
      type: "pie",
      backgroundColor: "transparent",
      height: 140,
      margin: 0,
      width: 140,
    },
    title: {
      text: "",
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: "pointer",
        dataLabels: {
          enabled: false,
        },
        borderWidth: 0,
        borderRadius: 0,
      },
    },
    tooltip: {
      valueSuffix: "%",
      outside: true,
    },
    series: [
      {
        name: "Land Features",
        type: "pie",
        innerSize: "70%",
        data: [
          {
            name: total.desc,
            y: Number(total.value.toFixed(2)),
            color: "rgba(159, 160, 163, 1)",
          },
          {
            name: avoidanceDeforestation.desc,
            y: Number(avoidanceDeforestation.value.toFixed(2)),
            color: "rgba(4, 71, 58, 1)",
          },
          {
            name: ecosystemRestoration.desc,
            y: Number(ecosystemRestoration.value.toFixed(2)),
            color: "rgba(7, 127, 104, 1)",
          },
        ],
      },
    ],
  });
};
