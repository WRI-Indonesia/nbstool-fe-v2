import { ImageWMS, WMTS } from "ol/source";
import ImageLayer from "ol/layer/Image";
import { LegendDto } from "~/models/interactive-map/legend";
import TileLayer from "ol/layer/Tile";

type LayerTitle =
  | "Site Information"
  | "Nature"
  | "People"
  | "Climate"
  | "Country Specific";

interface LayerItemResDto {
  citation: string;
  content_date: string;
  data_format: string;
  description: string;
  disclaimer: string;
  format: string;
  id: number;
  layers: string;
  matrix_set: string;
  name: string;
  service: string;
  source: string;
  source_link: string;
  spatial_resolution: string;
  srs: string;
  styles: string;
  url: string;
  version: string;
  short_description?: string;
  // WIP
  // child: LayerItemChildResDto[];
  child: LayerItemResDto[];
  has_child: boolean;
  parent_id?: number;
  parent_name?: string;
}

interface LayerItemChildResDto {
  citation: string;
  content_date: string;
  data_format: string;
  description: string;
  disclaimer: string;
  format: string;
  matrix_set: string;
  source: string;
  source_link: string;
  spatial_resolution: string;
  short_description: string;
  // WIP
  // child: LayerItemResDto[];
  child: [];
  has_child: boolean;
  group_code: string;
  group_image: string;
  gs_format: string;
  gs_name: string;
  gs_srs: string;
  gs_style: string;
  gs_type: string;
  gs_url: string;
  gs_version: string;
  parent_id: number;
  layer_id: number;
  parent_name: string;
  layer_name: string;
}

interface CountryLayers {
  Cambodia: [];
  Indonesia: [];
  Malaysia: [];
  Philippine: [];
  Thailand: [];
}

interface LayerItemsCountryGlobal {
  country: CountryLayers;
  global: LayerItemResDto[];
}

interface LayerItemsCountryGlobalMap {
  country: CountryLayers;
  global: Map<number, LayerItemDto>;
}

interface GetAllLayerResDto {
  result: {
    title: LayerTitle;
    group_image: string;
    order_no: number;
    items: LayerItemsCountryGlobal;
  }[];
}

// version from res still do not have legend and wms
type LayerItemDto = LayerItemResDto & {
  isChecked?: boolean;
  wms?: ImageLayer<ImageWMS> | TileLayer<WMTS>;
  legend?: LegendDto;
  groupTitle: LayerTitle;
};
// version for legend that already have legend, isChecked, and wms
type LayerLegendDto = LayerItemResDto & {
  isChecked: boolean;
  wms: ImageLayer<ImageWMS> | TileLayer<WMTS>;
  legend: LegendDto;
  groupTitle: LayerTitle;
};

interface LayerDto {
  title: LayerTitle;
  group_image: string;
  order_no: number;
  // items: LayerItemsCountryGlobalMap;
  items: Map<number, LayerItemDto>;
}

export type {
  LayerTitle,
  GetAllLayerResDto,
  LayerDto,
  LayerItemResDto,
  LayerItemDto,
  LayerLegendDto,
  LayerItemChildResDto,
};
