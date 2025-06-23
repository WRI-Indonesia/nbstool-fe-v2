interface SiteInformationDto {
  administrative_boundaries: {
    adm_bound: string;
    country: string;
    forest_cover: string;
    forest_pct: number;
    protect_pct: number;
    project_area: number;
    province: string;
    district: string;
  };
  annual_deforestation_rate: {
    graph_data: number[];
    change: string;
    text: string;
    pct: number;
    annual: string;
  };
  deforestation_risk: {
    risk_image: string;
    risk_type: string;
    risk_type_long: string;
  };
  disaster_risk: {
    drought: string;
    extreme_weather: string;
    floods: string;
    landslides: string;
    cyclone: string;
  };
  driver_of_deforestation: {
    driver_list: {
      area: string;
      area_pct: string;
      driver: string;
    }[];
    driver_text: string;
  };
  elevation: {
    elevation_class: string;
    number_of: number;
  };
  land_cover: {
    area_ha: string;
    area_pct: string;
    lc_class: string;
  }[];
  peatland_mangrove: {
    mangrove: number;
    peatland: number;
  };
}

interface SiteInformationResDto {
  result: {
    site_information: SiteInformationDto;
  };
}

export type { SiteInformationResDto, SiteInformationDto };
