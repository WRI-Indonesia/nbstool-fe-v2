export interface BenefitDto {
  climate: {
    potential_avoided: {
      project_duration: number;
      total_co2eq: number;
    };
    potential_sequestered: {
      proj_duration: number;
      total_co2eq: number;
    };
  };
  nature: {
    area_of_habitat: {
      avoided_deforestation: number;
      ecosystem_restoration: number;
    };
  };
  people: {
    ecosystem_services: {
      improve_water_yield: number;
      project_duration: number;
      reduce_erosion: number;
    };
  };
  site_information: {
    land_features: {
      eligible_avdef_ha: number;
      eligible_avdef_pct: number;
      eligible_ecosystem_restoration_ha: number;
      eligible_ecosystem_restoration_pct: number;
      non_eligible_project_area_ha: number;
      non_eligible_project_area_pct: number;
      total_aoi_area_ha: number;
    };
  };
}
