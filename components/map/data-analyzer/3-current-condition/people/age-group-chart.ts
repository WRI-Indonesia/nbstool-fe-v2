import Highcharts from "highcharts";

interface AgeGroupData {
  age10to30: number;
  age31to50: number;
  ageUpper50: number;
}

export const initAgeGroupChart = (data: AgeGroupData) => {
  const { age10to30, age31to50, ageUpper50 } = data;
  const arr = [age10to30, age31to50, ageUpper50];
  // eslint-disable-next-line import/no-named-as-default-member
  return Highcharts.chart({
    accessibility: { enabled: false },
    chart: {
      type: "column",
      renderTo: "ageGroupChart",
      height: 110,
      backgroundColor: "transparent",
      marginBottom: 25,
      marginRight: 0,
      width: 110,
    },
    credits: {
      position: { y: -12 },
    },
    title: { text: "" },
    xAxis: {
      categories: ["10-30", "31-50", ">50"],
      accessibility: {
        description: "Age Group",
      },
      labels: {
        style: { fontSize: "8px" },
      },
      gridLineColor: "transparent",
      lineColor: "#1da3dc",
      lineWidth: 1,
    },
    yAxis: {
      min: 0,
      max: Math.max(...arr),
      tickInterval: (Math.max(...arr) - Math.min(...arr)) / 4,
      title: {
        text: "",
      },
      labels: {
        enabled: false,
      },
      lineColor: "#1da3dc",
      lineWidth: 1,
      tickWidth: 0,
      gridLineColor: "transparent",
    },
    legend: { enabled: false },
    tooltip: {
      valueSuffix: " People",
      outside: true,
    },
    series: [
      {
        name: "Amount",
        type: "column",
        data: arr,
        color: "#1da3dc",
        borderRadius: 0,
        borderWidth: 0,
        cursor: "pointer",
        pointWidth: 25,
      },
    ],
  });
};
