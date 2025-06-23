import { Feature } from "ol";

interface OrganizationData {
  contact_name: string;
  email: string;
  extension: string;
  org_name: string;
  phone: string;
}

interface SpeciesData {
  site: string;
  numbers: string;
  species: string;
  "common-name": string;
  iucn: string;
}

interface CCBSection1Data {
  doc_issued: string;
  doc_version: string;
  ghg_end: string;
  ghg_start: string;
  project_country: string;
  project_end: string;
  project_name: string;
  project_proponent: OrganizationData[];
  project_province: string;
  project_start: string;
  valid_contact: string;
  valid_email: string;
  valid_org_name: string;
  valid_phone: string;
  validation_contact_name: string;
  validation_email: string;
  validation_extension: string;
  validation_org_name: string;
  validation_phone: string;
}

interface CCBSection2Data {
  adult_female_id: number;
  adult_male_id: number;
  children_female_id: number;
  children_male_id: number;
  climate_description_textarea: string;
  district_regulation_iterable: [
    {
      district_date_id: string;
      district_description_id: string;
      district_regulation_id: string;
      district_title_id: string;
    },
  ];
  elder_female_id: number;
  elder_male_id: number;
  emission_reduction: number[];
  "emission_reduction-number": number;
  entities: [
    {
      entities_contact_name: string;
      entities_email: string;
      entities_extension: string;
      entities_org_name: string;
      entities_phone: string;
    },
  ];
  ethnicity_description_textarea: string;
  household: 3344;
  illegal_iterable: [{}];
  indigenous_rights_textarea: string;
  legal_permission: string;
  legal_type: string;
  location_description_textarea: string;
  meetings_type: string;
  national_regulation_iterable: {
    national_date_id: string;
    national_description_id: string;
    national_regulation_id: string;
    national_title_id: string;
  }[];
  ongoing_dispute_textarea: string;
  plant_description_textarea: string;
  proj_basis_regulation_textarea: string;
  proj_biodiversity_objective: string;
  proj_climate_objective: string;
  proj_community_objective: string;
  proj_emission_reduction_number: 5667;
  proj_forest_type: [{}];
  proj_license_textarea: string;
  proj_location_textarea: string;
  proj_prior_condition_textarea: string;
  proj_scale: string;
  project_proponent: [{}];
  project_zone: {};
  project_zone_description_textarea: string;
  provincial_regulation_iterable: {
    provincial_date_id: string;
    provincial_description_id: string;
    provincial_regulation_id: string;
    provincial_title_id: string;
  }[];
  regulation_iterable: {
    approval_id: string;
    date_id: string;
    description_id: string;
    regulation_id: string;
    title_id: string;
  }[];
  stakeholder_iterable: {
    actor_id: string;
    interest_id: string;
    right_id: string;
    role_id: string;
    stakeholder_id: string;
  }[];
  team_member_iterable: {
    member_role_id: string;
    name_id: string;
    organization_id: string;
    position_id: string;
  }[];
  teenager_female_id: 4;
  teenager_male_id: 3;
  tools_type: string;
  without_project_textarea: string;
}

interface CCBSection3Data {
  proj_location_textarea: string;
  proj_general_information: string;
  proj_reference_region_rate: string;
  proj_reference_region_location: string;
  proj_leakage_belt: string;
  year_historical_reference_start: 222;
  year_historical_reference_end: 333;
  proj_crediting_period_start: string;
  proj_crediting_period_end: string;
  redd_gas_site1: {
    co2: {
      "included-excluded"?: string;
      justification: string;
    };
    ch4: {
      "included-excluded"?: string;
      justification: string;
    };
    n2o: {
      "included-excluded"?: string;
      justification: string;
    };
    "other-gas"?: {
      gas_name: string;
      "included-excluded"?: string;
      justification: string;
    }[];
  }[];
  arr_gas_site1: {
    co2: {
      "included-excluded"?: string;
      justification: string;
    };
    ch4: {
      "included-excluded"?: string;
      justification: string;
    };
    n2o: {
      "included-excluded"?: string;
      justification: string;
    };
    "other-gas"?: {
      gas_name: string;
      "included-excluded"?: string;
      justification: string;
    }[];
  }[];
  wrc_gas_site1: {
    co2: {
      "included-excluded"?: string;
      justification: string;
    };
    ch4: {
      "included-excluded"?: string;
      justification: string;
    };
    n2o: {
      "included-excluded"?: string;
      justification: string;
    };
    "other-gas"?: {
      gas_name: string;
      "included-excluded"?: string;
      justification: string;
    }[];
  }[];
  proj_baseline_scenario: string;
  proj_definition_boundaries: string;
  unplanned_def_area: 11;
  reference_region_rate_area: 22;
  reference_region_location_area: 33;
  leakage_belt_area: 44;
  proj_historical_deforestation_analysis: string;
  proj_data_collection: string;
  proj_map_accuracy: string;
  proj_annual_projected_def_by_year: {
    "nonpeat-sdf": string;
    "peatland-sdf": string;
    "nonpeat-smf": string;
    "peatland-smf": string;
    "nonpeat-ssf": string;
    "peatland-ssf": string;
  }[];
  "proj_estimate_agb_soc-nonpeat-sdf-agb": number;
  "proj_estimate_agb_soc-nonpeat-sdf-soc": number;
  "proj_estimate_agb_soc-peatland-sdf-agb": number;
  "proj_estimate_agb_soc-peatland-sdf-soc": number;
  "proj_estimate_agb_soc-nonpeat-smf-agb": number;
  "proj_estimate_agb_soc-nonpeat-smf-soc": number;
  "proj_estimate_agb_soc-peatland-smf-agb": number;
  "proj_estimate_agb_soc-peatland-smf-soc": number;
  "proj_estimate_agb_soc-nonpeat-ssf-agb": number;
  "proj_estimate_agb_soc-nonpeat-ssf-soc": number;
  "proj_estimate_agb_soc-peatland-ssf-agb": number;
  "proj_estimate_agb_soc-peatland-ssf-soc": number;
}

interface CCBSection4Data {
  proj_community_condition: string;
  proj_community_information: string;
  proj_community_monitoring_output: {
    "output-indicator": string;
    "output-proposed-frequency": string;
    "output-proposed-method": string;
    "output-variable": string;
  }[];
  proj_community_monitoring_threat: {
    "threat-indicator": string;
    "threat-proposed-frequency": string;
    "threat-proposed-method": string;
    "threat-variable": string;
  }[];
  proj_deforestation_threat: string;
  proj_population_ethnicity: string;
  proj_population_livelihood: string;
  proj_village_population: [
    {
      man: number;
      total_pop: number;
      woman: number;
      village: string;
    },
  ];
}

interface CCBSection5Data {
  proj_flora: SpeciesData[];
  proj_birds: SpeciesData[];
  proj_mammals: SpeciesData[];
  proj_amphibians: SpeciesData[];
  proj_reptiles: SpeciesData[];
  proj_existing_biodiversity_condition: string;
  proj_biodiversity_threat: string;
  proj_biodiversity_current_condition: string;
  proj_optional_criteria: string;
}

interface CCBFormData {
  result: {
    section_1: CCBSection1Data;
    section_2: CCBSection2Data;
    section_3: CCBSection3Data;
    section_4: CCBSection4Data;
    section_5: CCBSection5Data;
  };
}

export type {
  OrganizationData,
  CCBSection1Data,
  CCBSection2Data,
  CCBSection3Data,
  CCBSection4Data,
  CCBSection5Data,
  CCBFormData,
};
