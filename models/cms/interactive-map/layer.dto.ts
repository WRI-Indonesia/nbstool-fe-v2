interface LayerItemDto {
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
  short_description: string;
  source: string;
  source_link: string;
  spatial_resolution: string;
  srs: string;
  styles: string;
  url: string;
  version: string;
  groupId: number;
}

interface LayerGroupDto {
  id: number;
  group_image: string;
  items: LayerItemDto[];
  order_no: number;
  title: string;
}

interface LayerDto {
  layers: LayerGroupDto[];
}

export type { LayerDto, LayerItemDto, LayerGroupDto };
