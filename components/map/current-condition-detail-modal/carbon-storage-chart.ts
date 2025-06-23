import Highcharts from "highcharts";

interface CarbonStorageData {
  aboveGroundBiomass: number;
  soilOrganicCarbon: number;
  belowGroundBiomass: number;
}

export const initCarbonStorageChart = (data: CarbonStorageData) => {
  const { aboveGroundBiomass, soilOrganicCarbon, belowGroundBiomass } = data;
  // eslint-disable-next-line import/no-named-as-default-member
  return Highcharts.chart({
    accessibility: { enabled: false },
    chart: {
      renderTo: "initCarbonStorageChartDetail",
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
        dataLabels: [
          {
            enabled: false,
          },
          {
            enabled: true,
            format: "{point.y:.1f}%",
            style: {
              fontSize: "12px",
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
        innerSize: "70%",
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
