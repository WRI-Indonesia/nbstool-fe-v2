import Highcharts from "highcharts";

interface GenderProportionData {
  woman: number;
  man: number;
  title: string;
}

export const initGenderProportion = (data: GenderProportionData) => {
  const { woman, man, title } = data;
  // eslint-disable-next-line import/no-named-as-default-member
  return Highcharts.chart({
    accessibility: { enabled: false },
    chart: {
      renderTo: "genderProportionChart",
      type: "pie",
      backgroundColor: "transparent",
      height: 120,
      margin: 0,
      marginRight: 10,
      width: 120,
    },
    title: {
      floating: true,
      text: title,
      style: { fontSize: "11px" },
      x: -5,
      y: 47,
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
        name: "Climate Carbon",
        type: "pie",
        innerSize: "80%",
        data: [
          {
            name: "Man",
            y: Number(man.toFixed(2)),
            color: "#1da3dc",
          },
          {
            name: "Woman",
            y: Number(woman.toFixed(2)),
            color: "rgba(238, 126, 160, 1)",
          },
        ],
      },
    ],
  });
};
