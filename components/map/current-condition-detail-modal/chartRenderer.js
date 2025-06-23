import * as echarts from "echarts/core";
import { BarChart, PictorialBarChart, PieChart } from "echarts/charts";
import {
  TitleComponent,
  // TooltipComponent,
  // DatasetComponent,
  LegendComponent,
  GridComponent,
} from "echarts/components";
import { SVGRenderer } from "echarts/renderers";
// import { LabelLayout } from "echarts/features";

export const initHistoricalDeforestation = (target, option) => {
  echarts.use([BarChart, TitleComponent, GridComponent, SVGRenderer]);

  const temp = echarts.init(target);

  temp.setOption(option);

  return temp;
};

export const initTemperature = (target, option) => {
  echarts.use([BarChart, TitleComponent, GridComponent, SVGRenderer]);

  const temp = echarts.init(target);

  temp.setOption(option);

  return temp;
};

export const initPrecipitation = (target, option) => {
  echarts.use([BarChart, TitleComponent, GridComponent, SVGRenderer]);

  const temp = echarts.init(target);

  temp.setOption(option);

  return temp;
};

export const initCarbonStorageChart = (target, option) => {
  echarts.use([
    PieChart,
    TitleComponent,
    LegendComponent,
    GridComponent,
    SVGRenderer,
  ]);

  const temp = echarts.init(target);

  temp.setOption(option);

  return temp;
};

export const initBurnedLand = (target, option) => {
  echarts.use([BarChart, TitleComponent, GridComponent, SVGRenderer]);

  const temp = echarts.init(target);

  temp.setOption(option);

  return temp;
};

export const initGenderProportion = (target, option) => {
  echarts.use([PieChart, TitleComponent, LegendComponent, SVGRenderer]);

  const temp = echarts.init(target);

  temp.setOption(option);

  return temp;
};

export const initAgeGroup = (target, option) => {
  echarts.use([PictorialBarChart, BarChart, GridComponent, SVGRenderer]);

  const temp = echarts.init(target);

  temp.setOption(option);

  return temp;
};

export const initWater = (target, option) => {
  echarts.use([PictorialBarChart, GridComponent, SVGRenderer]);

  const temp = echarts.init(target);

  temp.setOption(option);

  return temp;
};

export const initEconomic = (target, option) => {
  echarts.use([BarChart, TitleComponent, GridComponent, SVGRenderer]);

  const temp = echarts.init(target);

  temp.setOption(option);

  return temp;
};
