import Highcharts from "highcharts";

export const initBurnedLandChart = (
  data: number[],
  yearTitle: string,
  burnedTitle: string,
) => {
  // eslint-disable-next-line import/no-named-as-default-member
  return Highcharts.chart({
    accessibility: { enabled: false },
    chart: {
      type: "column",
      renderTo: "burnedLandChart",
      height: 150,
      backgroundColor: "transparent",
      marginBottom: 45,
      marginRight: 5,
      marginLeft: 48,
    },
    title: { text: "" },
    xAxis: {
      categories: [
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
      accessibility: {
        description: yearTitle,
      },
      labels: {
        style: { fontSize: "7px", color: "white" },
      },
      lineColor: "white",
      title: {
        text: yearTitle,
        style: { fontSize: "8px", color: "white" },
      },
    },
    yAxis: {
      min: 0,
      max: Math.max(...data),
      tickInterval: (Math.max(...data) - Math.min(...data)) / 4,
      title: {
        text: `${burnedTitle} (ha)`,
        style: { fontSize: "8px", color: "white" },
      },
      labels: {
        style: { fontSize: "7px", color: "white" },
      },
      lineColor: "white",
      lineWidth: 1,
      tickWidth: 0,
      gridLineColor: "transparent",
    },
    legend: { enabled: false },
    tooltip: {
      valueSuffix: " (Ha)",
      outside: true,
    },
    series: [
      {
        type: "column",
        name: burnedTitle,
        data,
        color: "rgba(219, 34, 34, 1)",
        borderRadius: 30,
        pointWidth: 5,
        borderWidth: 0,
        cursor: "pointer",
      },
    ],
  });
};
