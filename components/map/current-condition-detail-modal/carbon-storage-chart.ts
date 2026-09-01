import Highcharts from "highcharts";

interface CarbonStorageData {
  aboveGroundBiomass: number;
  soilOrganicCarbon: number;
  belowGroundBiomass: number;
  totalCarbonStorage: string;
}

export const initCarbonStorageChart = (data: CarbonStorageData) => {
  const {
    aboveGroundBiomass,
    soilOrganicCarbon,
    belowGroundBiomass,
    totalCarbonStorage,
  } = data;
  // eslint-disable-next-line import/no-named-as-default-member
  return Highcharts.chart({
    accessibility: { enabled: false },
    chart: {
      renderTo: "initCarbonStorageChartDetail",
      type: "pie",
      backgroundColor: "transparent",
      height: 360,
      margin: 0,
      width: 360,
    },
    title: {
      text: `${totalCarbonStorage}<br/>CO<sub>2</sub>e`,
      verticalAlign: "middle",
      floating: true,
      style: {
        fontSize: "36px",
        fontWeight: "600",
        color: "rgba(18, 94, 146, 1)",
      },
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: "pointer",
        dataLabels: [
          {
            enabled: false,
          },
          {
            enabled: true,
            format: "{point.y:.1f}%",
            style: {
              fontSize: "16px",
              color: "black",
              textOutline: "white",
            },
          },
        ],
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
        name: "Carbon Storage",
        type: "pie",
        innerSize: "85%",
        data: [
          {
            name: "Above Ground Biomass",
            y: aboveGroundBiomass,
            color: "rgba(13, 70, 110, 1)",
          },
          {
            name: "Soil Organic Carbon",
            y: soilOrganicCarbon,
            color: "rgba(22, 117, 183, 1)",
          },
          {
            name: "Below Ground Biomass",
            y: belowGroundBiomass,
            color: "rgba(208, 227, 241, 1)",
          },
        ],
      },
    ],
  });
};
