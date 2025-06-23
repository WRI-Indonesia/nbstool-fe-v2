import Highcharts from "highcharts";

interface ClimateCarbonData {
  aboveGroundBiomass: number;
  soilOrganicCarbon: number;
  belowGroundBiomass: number;
}

export const initClimateCarbonChart = (data: ClimateCarbonData) => {
  const { aboveGroundBiomass, soilOrganicCarbon, belowGroundBiomass } = data;
  // eslint-disable-next-line import/no-named-as-default-member
  return Highcharts.chart({
    accessibility: { enabled: false },
    chart: {
      renderTo: "climateCarbonChart",
      type: "pie",
      backgroundColor: "transparent",
      height: 120,
      margin: 0,
      marginRight: 10,
      width: 120,
    },
    title: { text: "" },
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
      outside: true,
    },
    series: [
      {
        name: "Climate Carbon",
        type: "pie",
        innerSize: "80%",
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
            color: "rgba(255, 255, 255, 1)",
          },
        ],
      },
    ],
  });
};
