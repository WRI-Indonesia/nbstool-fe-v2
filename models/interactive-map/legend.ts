interface PolygonSymbolizers {
  stroke?: string;
  "stroke-width"?: string;
  "stroke-opacity"?: string;
  "stroke-linecap"?: string;
  "stroke-linejoin"?: string;
  fill: string;
  "fill-opacity": string;
}

interface RasterSymbolizers {
  colormap: {
    entries: {
      quantity: string;
      color: string;
      opacity: string;
      label: string;
    }[];
    type: string;
  };
  opacity: string;
}

interface PointSymbolizers {
  title: string;
  abstract: string;
  url: string;
  size: string;
  opacity: string;
  rotation: string;
  graphics: {
    mark: string;
    fill: string;
    "fill-opacity": string;
    stroke: string;
    "stroke-width": string;
    "stroke-opacity": string;
    "stroke-linecap": string;
    "stroke-linejoin": string;
  }[];
}

interface LegendRes {
  layerName: string;
  title: string;
  rules: {
    name: string;
    title?: string;
    filter?: string;
    symbolizers:
      | { Polygon: PolygonSymbolizers }[]
      | { Raster: RasterSymbolizers }[]
      | { Point: PointSymbolizers }[];
  }[];
}

interface GetLegendUrlRes {
  Legend: LegendRes[];
}

interface LegendItemDto {
  name: string;
  color?: string;
}

interface LegendDto {
  id: number;
  title: string;
  isGradient: boolean;
  items: LegendItemDto[];
  visible: boolean;
  opacity: number;
  colors?: string[];
  source: string;
  filterToPolygon: boolean;
}

export type {
  GetLegendUrlRes,
  LegendRes,
  PointSymbolizers,
  RasterSymbolizers,
  PolygonSymbolizers,
  LegendDto,
  LegendItemDto,
};
