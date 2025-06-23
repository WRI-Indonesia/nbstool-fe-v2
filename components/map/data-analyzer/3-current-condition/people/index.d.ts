type PeopleDto =
  | PeopleGeneralDto
  | PeopleVietDto
  | PeopleIDDto
  | PeopleMYDto
  | PeoplePHDto
  | PeopleTHDto;

interface PeopleGeneralDto {
  country_specific: {
    demography: {
      age_group: {
        age_category: string;
        age_group: string;
        population: number;
      }[];
      general?: {
        density: string;
        female: number;
        female_pct: string;
        growth: string;
        household: number;
        male: number;
        male_pct: string;
        population: number;
      };
      density?: string;
      district?: string;
      household?: string;
      migrated?: string;
      population?: string;
      population_growth?: string;
      pria?: number;
      pria_pct?: number;
      province?: string;
      social?: string;
      u_10_30?: number;
      u_10_30_pct?: number;
      u_31_50?: number;
      u_31_50_pct?: number;
      u_a50?: number;
      u_a50_pct?: number;
      wanita?: number;
      wanita_pct?: number;
    };
    economy: {
      consumer_price: number;
      current_price: number;
      current_price_chart: {
        gdp: string;
        gini: string;
        income: string;
        poverty: string;
        years: string;
      }[];
      gdp_capita: number;
      gini_ratio: number;
      growth_rate: number;
      industries: {
        industry: string;
        value: number;
      }[];
      latest_year: number;
      net_income_average: number;
      net_income_sectors: {
        sector: string;
        value: string;
      }[];
      poverty_line: number;
      purchasing_power: number;
    };
    education: {
      total_literacy: string;
      total_school: number;
      total_university: number;
    };
    employment: {
      general: {
        major_sector: string;
        major_status: string;
        population: string;
        underemployment_rate: string;
        underemployment_total: string;
        unemployment_rate: string;
        unemployment_total: string;
      };
      status: {
        category: string;
        total: number;
      }[];
    };
    health: {
      disease: {
        disease: string;
        percentage: string;
      }[];
      overweight_pct: number;
      stunting_pct: number;
      total_doctor: string;
      total_medical_worker: string;
      underweight_pct: number;
      wasting_pct: number;
    };
    location: {
      country: string;
      district: string;
      province: string;
    };
    water: {
      drink_source: {
        percentage: string;
        source: string;
      }[];
      safe_source: {
        percentage: string;
        source: string;
      }[];
      waste_source: {
        percentage: string;
        source: string;
      }[];
    };
  };
  demography: {
    pria: number;
    pria_pct: number;
    u_10_30: number;
    u_10_30_pct: number;
    u_31_50: number;
    u_31_50_pct: number;
    u_a50: number;
    u_a50_pct: number;
    wanita: number;
    wanita_pct: number;
    density: number;
    district: string;
    household: number;
    migrated: number;
    population: number;
    population_growth: number;
    province: string;
  };
  education: {
    junior: number;
    university: number;
  };
  employment: {
    pengangguran: number;
    pengangguran_pct: number;
    sektor: string;
    top_3_sektor: string[];
  };
  ethnicity: [];
  health: {
    facilities: number;
    med_work: number;
  };
  water: {
    ground_water?: number;
    other?: number;
    surface_water?: number;
    water_yield?: string;
  };
}

interface PeopleIDDto {
  country_specific: {
    demography: {
      age_group: {
        age_category: string;
        age_group: string;
        population: number;
      }[];
      general?: {
        density: string;
        female: number;
        female_pct: string;
        growth: string;
        household: number;
        male: number;
        male_pct: string;
        population: number;
      };
      density?: string;
      district?: string;
      household?: string;
      migrated?: string;
      population?: string;
      population_growth?: string;
      pria?: number;
      pria_pct?: number;
      province?: string;
      social?: string;
      u_10_30?: number;
      u_10_30_pct?: number;
      u_31_50?: number;
      u_31_50_pct?: number;
      u_a50?: number;
      u_a50_pct?: number;
      wanita?: number;
      wanita_pct?: number;
    };
    economy: {
      consumer_price: number;
      current_price: number;
      current_price_chart: {
        gdp: string;
        gini: string;
        income: string;
        poverty: string;
        years: string;
      }[];
      gdp_capita: number;
      gini_ratio: number;
      growth_rate: number;
      industries: {
        industry: string;
        value: number;
      }[];
      latest_year: number;
      net_income_average: number;
      net_income_sectors: {
        sector: string;
        value: string;
      }[];
      poverty_line: number;
      purchasing_power: number;
    };
    education: {
      total_literacy: string;
      total_school: number;
      total_university: number;
    };
    employment: {
      general: {
        major_sector: string;
        major_status: string;
        population: string;
        underemployment_rate: string;
        underemployment_total: string;
        unemployment_rate: string;
        unemployment_total: string;
      };
      status: {
        category: string;
        total: number;
      }[];
    };
    health: {
      disease: {
        disease: string;
        percentage: string;
      }[];
      overweight_pct: number;
      stunting_pct: number;
      total_doctor: string;
      total_medical_worker: string;
      underweight_pct: number;
      wasting_pct: number;
    };
    location: {
      country: string;
      district: string;
      province: string;
    };
    water: {
      drink_source: {
        percentage: string;
        source: string;
        code: string;
      }[];
      safe_source: {
        percentage: string;
        source: string;
      }[];
      waste_source: {
        percentage: string;
        source: string;
      }[];
    };
  };
  demography: {
    pria: number;
    pria_pct: number;
    u_10_30: number;
    u_10_30_pct: number;
    u_31_50: number;
    u_31_50_pct: number;
    u_a50: number;
    u_a50_pct: number;
    wanita: number;
    wanita_pct: number;
    density: number;
    district: string;
    household: number;
    migrated: number;
    population: number;
    population_growth: number;
    province: string;
  };
  education: {
    junior: number;
    university: number;
  };
  employment: {
    pengangguran: number;
    pengangguran_pct: number;
    sektor: string;
    top_3_sektor: string[];
  };
  ethnicity: [];
  health: {
    facilities: number;
    med_work: number;
  };
  water: {
    ground_water?: number;
    other?: number;
    surface_water?: number;
    water_yield?: string;
  };
}

interface PeopleVietDto {
  country_specific: {
    demography: {
      emigration_rate_pct: number;
      emigration_value: number;
      immigration_rate_pct: number;
      immigration_value: number;
      latest_year: number;
      population_density: number;
      population_female: number;
      population_female_pct: number;
      population_growth_pct: number;
      population_male: number;
      population_male_pct: number;
      population_total: number;
    };
    economy: {
      cpi_month: number;
      cpi_value: number;
      cpi_year: number;
      gdp_growth: number;
      gdp_industries: Array<{
        category: string;
        value: number;
      }>;
      gdp_per_capita: number;
      gini_ratio_pct: number;
      gini_ratio_year: number;
      health_insurance_pct: number;
      latest_year: number;
      monthly_income_per_capita: number;
      social_insurance_pct: number;
      top_3_commodities: Array<{
        category: string;
        unit: string;
        code: string;
        value: number;
      }>;
      unemployment_insurance_pct: number;
    };
    education: {
      education_literate_female_pct: number;
      education_literate_male_pct: number;
      education_literate_pct: number;
      latest_year: number;
      student_general: number;
      student_general_minority: number;
      student_general_schoolgirl: number;
      student_kindergarten: number;
      student_universities: number;
      student_vocational: number;
      teacher_general: number;
      teacher_general_minority: number;
      teacher_general_woman: number;
      teacher_kindergarten: number;
      teacher_universities: number;
      teacher_vocational: number;
    };
    employment: {
      employment_rate_diff_pct: number;
      employment_rate_pct: number;
      employment_rate_prev_year_pct: number;
      employment_value: number;
      labour_force: number;
      latest_year: number;
      trend_chart: Array<{
        employment: number;
        underemployment: number;
        unemployment: number;
        year: number;
      }>;
      underemployment_rate_diff_pct: number;
      underemployment_rate_pct: number;
      underemployment_rate_prev_year_pct: number;
      unemployment_rate_diff_pct: number;
      unemployment_rate_pct: number;
      unemployment_rate_prev_year_pct: number;
    };
    health: {
      aids_deaths_5_years_avg: number;
      aids_deaths_5_years_total: number;
      aids_deaths_latest_year: number;
      children_vaccination_diff: number;
      children_vaccination_latest_value: number;
      children_vaccination_latest_year: number;
      children_vaccination_status: "Decrease";
      health_facilities: Array<{
        category: string;
        value: number;
      }>;
      health_facilities_total: string;
      height_for_age_malnutrition: number;
      latest_year: number;
      medical_staff: Array<{
        category: string;
        value: number;
      }>;
    };
    hhs: {
      house_structures: Array<{
        category: string;
        value: number;
      }>;
      latest_year: number;
      national_electricity_latest_year: number;
      national_electricity_pct: number;
      solid_waste_collected: number;
      solid_waste_collected_national_criteria: number;
      solid_waste_latest_year: number;
      toilet_usage_pct: number;
      water_source_centralized_pct: number;
      water_source_hygienic_pct: number;
      water_source_latest_year: number;
    };
    land_use: {
      agricultural_production_land: number;
      forestry_land: number;
      homestead_land: number;
      latest_year: number;
      specially_used_land: number;
    };
    location: {
      country: string;
      district: string;
      province: string;
    };
  };
  demography: {
    density: string;
    district: string;
    household: string;
    migrated: string;
    population: string;
    population_growth: string;
    pria: number;
    pria_pct: number;
    province: string;
    social: string;
    u_10_30: number;
    u_10_30_pct: number;
    u_31_50: number;
    u_31_50_pct: number;
    u_a50: number;
    u_a50_pct: number;
    wanita: number;
    wanita_pct: number;
  };
  education: {
    junior: number;
    university: number;
  };
  employment: {
    pengangguran: number;
    pengangguran_pct: number;
    sektor: string;
    top_3_sektor: string[];
  };
  ethnicity: string[];
  health: {
    facilities: number;
    med_work: number;
  };
  water: {
    water_yield: string;
  };
}

interface PeoplePHDto {
  country_specific: {
    demography: {
      households_total: number;
      inter_regional_in_migrants: number;
      inter_regional_out_migrants: number;
      intra_regional_migrants: number;
      latest_year: number;
      net_number_of_migrants: number;
      population_density: number;
      population_female: number;
      population_growth_pct: number;
      population_male: number;
      population_pyramid: {
        age_group: string;
        female: number;
        male: number;
      }[];
      population_total: number;
      region: string;
    };
    economy: {
      average_expenditure: number | null;
      average_income: number | null;
      cpi_pct: number | null;
      gdp_chart: {
        gini_ratio: number | null;
        growth: number | null;
        poverty: number | null;
        value: number | null;
        year: number;
      }[];
      gdp_contribute_pct: number;
      gdp_current_price: number;
      gdp_current_price_per_capita: number;
      gdp_growth: number;
      gdp_sector_category: string[];
      gdp_total: number;
      gdp_value: number;
      gini_ratio_pct: number;
      latest_year: number;
      poverty_incidence_families_pct: number;
      poverty_per_capita_php: number;
      poverty_severity_pct: number;
      region: string;
    };
    education: {
      education_infrastructure: {
        period: string;
        private: number;
        public: number;
        total: number;
      }[];
      employed_college_graduate: number;
      employed_college_undergraduate: number;
      employed_most_common_grade_category: string;
      employed_most_common_grade_value: number;
      graduated_from_college: number;
      graduated_from_school: number;
      latest_year: number;
      literacy_rate: {
        female: number;
        male: number;
        year: number;
      }[];
      literacy_rate_female: number;
      literacy_rate_latest_year: number;
      literacy_rate_male: number;
      region: string;
      school_latest_year: string;
      school_private_shs: number;
      school_public_shs: number;
    };
    employment: {
      employment_rate: number;
      employment_status_trend_chart: {
        employment_rate: number;
        labor_force_participation_rate: number;
        underemployment_rate: number;
        unemployment_rate: number;
        year: number;
      }[];
      employment_top_10_category: string[];
      labor_force_participation_rate: number;
      latest_year: number;
      region: string;
      underemployment_rate: number;
      unemployment_rate: number;
      most_prominent_sector: string;
      most_prominent_sector_year: string;
    };
    health: {
      hospital_government: number;
      hospital_private: number;
      hospital_total: number;
      latest_year: number;
      medical_dentists: number;
      medical_doctors: number;
      medical_midwives: number;
      medical_nurses: number;
      prevalance_malnutrition: {
        "0-5": {
          Overweight: number;
          Stunting: number;
          Underweight: number;
          Wasting: number;
        };
        "5-10": {
          Overweight: number;
          Stunting: number;
          Underweight: number;
          Wasting: number;
        };
      };
      region: string;
    };
    hhs: {
      drinking_water_supply: {
        category: string;
        value: number;
      }[];
      latest_year: number;
      region: string;
      wastewater: {
        category: string;
        value: number;
      }[];
    };
    land_distribution: {
      land_distribution_non_private_agriculture: number;
      land_distribution_private_agriculture: number;
      latest_year: string;
      region: string;
      agriculture_distribution_private: {
        category: string;
        pct: number;
        value: number;
      }[];
      agriculture_distribution_non_private: {
        category: string;
        pct: number;
        value: number;
      }[];
    };
    location: {
      country: string;
      district: string;
      province: string;
    };
  };
}

interface PeopleTHDto {
  country_specific: {
    demography: {
      latest_year: string;
      migrants_in: number;
      migrants_out: number;
      population_density_per_sq_km: number;
      population_female: number;
      population_houses: number;
      population_male: number;
      population_pyramid: {
        age_group: string;
        female: number;
        male: number;
      }[];

      population_total: number;
      population_growth_pct: number;
    };
    economy: {
      annual_income_latest_year: number;
      annual_income_value: number;
      cpi_group: {
        category: string;
        value: number;
      }[];
      cpi_latest_year: number;
      cpi_value: number;
      crop_rice_harvested_area: number;
      crop_rice_planted_area: number;
      crop_rice_production: number;
      expenditure_chart: {
        avg_household_expenditure: number | null;
        avg_monthly_income: number | null;
        poverty_expenditure: number | null;
        year: number | null;
      }[];
      factories_operation_employee: number;
      factories_operation_investment: number;
      factories_operation_latest_year: number;
      factories_operation_total: number;
      gpp_per_capita: number;
      gpp_per_capita_year: number;
      gpp_sector: {
        category: string;
        value: number;
      }[];
      household_expenditure_average: number;
      household_expenditure_average_pct: number;
      household_expenditure_poverty: number;
      household_expenditure_poverty_pct: number;
      income_monthly: number;
      land_use_category: string;
      land_use_total: number;
      land_use_value: number;
      latest_year: number;
    };
    education: {
      attainment_higher_level_female: number;
      attainment_higher_level_male: number;
      attainment_highest_category: string;
      attainment_top_3: {
        category: string;
        value: number;
        pct: number;
      }[];
      g12_work: {
        category: string;
        period: number;
        value: number;
      }[];
      latest_year: string;
      literacy_rate_aged_6_female: number;
      literacy_rate_aged_6_male: number;
      literacy_rate_aged_6_total: number;
      literacy_rate_can_read_not_study_female: number;
      literacy_rate_can_read_not_study_male: number;
      literacy_rate_female_pct: number;
      literacy_rate_male_pct: number;
      education_infrastructure_classroom: null | number;
      education_infrastructure_school: null | number;
      education_infrastructure_student: null | number;
    };
    employment: {
      employed_economic_activity_category: string;
      employed_economic_activity_value: number;
      employed_occupation_category: string;
      employed_occupation_value: number;
      employed_sector_category: string;
      employed_sector_value: number;
      employment_trend_chart: {
        employment: number;
        quarter: string;
        unemployment: number;
        year: number;
      }[];
      latest_year: string;
      quarter: string;
      unemployed_female_total: number;
      unemployed_female_total_pct: number;
      unemployed_male_total: number;
      unemployed_male_total_pct: number;
    };
    health: {
      disability_by_type_and_gender: {
        Female: number;
        Male: number;
        category: string;
      }[];
      disabled_latest_year: number;
      disease: {
        category: string;
        value: number;
      }[];
      disease_latest_year: number;
      hospital: {
        category: string;
        value: number;
      }[];
      hospital_latest_year: number;
      hospital_total: number;
      latest_year: number;
      malnutrition_data: {
        malnutrition_chart: Record<
          string,
          {
            obesity: number;
            stunting: number;
            thinness: number;
          }
        >;
      };
      latest_year: number;
      medical_workers: {
        category: string;
        value: number;
      }[];
    };
    hhs: {
      annual_stored_water_per_capita: number;
      avg_annual_runoff_per_capita: number;
      balance_of_water: number;
      district: string;
      flood_prone_area_vs_total_area: number;
      govrnmeent_offices_access_water: number;
      groudwater_availability_per_capita: number;
      groundwater_quality: number;
      groundwater_used_vs_usable: number;
      households_good_quality_water: number;
      landslide_prone_vs_total_area: number;
      latest_year: number;
      manufacturing_water_quality: number;
      rural_households_access_water: number;
      services_water_quality: number;
      stored_water_per_agricultural_area: number;
      urban_area_flood_zone_vs_total_urban_area: number;
      urban_households_access_water: number;
      village_with_wastewater_treatment: number;
      waste_solid_in_municipality: number;
      waste_solid_outside_municipality: number;
      waste_solid_total: number;
      water_consumption_per_capita: number;
    };
    location: {
      country: string;
      district: string;
      province: string;
    };
  };
}

interface PeopleMYDto {
  country_specific: {
    demography: {
      district: string;
      households_latest_period: number;
      latest_year: number;
      number_of_households: number;
      population_growth: number;
      population_density: number;
      population_pyramid: {
        age: string;
        female: number;
        male: number;
      }[];
      population_total: 503400;
    };
    economy: {
      cpi_index: number;
      economy_chart_data: {
        gdp: number;
        gdp_per_capita: number;
        gni: number;
        year: number;
      }[];
      gdp_current: number;
      gdp_current_latest_year: number;
      gdp_growth: number;
      gdp_industry: {
        category: string;
        value: number;
      }[];
      gdp_per_capita: number;
      gini_ratio_pct: number;
      household_income_gross_median: number;
      latest_year: number;
      relative_poverty_incidence: number;
    };
    education: {
      education_chart_data: {
        educators: number;
        facilities: number;
        year: number;
      }[];
      employed_graduated: number;
      latest_year: number;
      outside_labour_graduated: number;
      unemployed_graduated: number;
    };
    employment: {
      employed_graduated: number;
      employed_graduated_female: number;
      employed_graduated_male: number;
      employed_graduated_rate_data: number;
      employment_graduated_rate: number;
      employment_industry: {
        category: string;
        value: number;
        code: string;
      }[];
      employment_total: number;
      latest_year: number;
      outside_labour_graduated_female: number;
      outside_labour_graduated_male: number;
      unemployed_graduated: number;
      unemployed_graduated_female: number;
      unemployed_graduated_male: number;
      unemployed_graduated_rate_data: number;
      unemployment_graduated_rate: number;
      unemployment_total: number;
    };
    health: {
      child_stunting_pct: number;
      child_stunting_year: number;
      child_underweight_pct: number;
      child_underweight_year: number;
      latest_year: number;
      private_hospital: number;
      public_hospital: number;
      obesity_pct: number;
      obesity_total: number;
    };
    hhs: {
      clean_water_supply_pct: number;
      clean_water_supply_year: number;
      drinking_pct: number;
      drinking_year: number;
      housing_unit: {
        category: string;
        value: number;
      }[];
      latest_year: number;
      malaysian_housing_unit: {
        category: string;
        value: number;
      }[];
      sanitary_latrines_pct: number;
      sanitary_latrines_year: number;
      water_chart: {
        domestic_water_consumption: 560.2;
        nondomestic_water_consumption: number;
        water_supplied: number;
        year: string;
      }[];
      water_state_consumption_domestic_perday: number;
      water_state_consumption_nondomestic_perday: number;
      water_state_latest_year: string;
      water_state_supply_production_perday: number;
    };
    land_use: {
      latest_year: number;
      reserved_forests_area: number;
    };
    location: {
      country: string;
      district: string;
      province: string;
    };
  };
}

interface PeopleResDto {
  result: {
    people: PeopleDto | PeopleVietDto;
  };
}

export type {
  PeopleResDto,
  PeopleDto,
  PeopleGeneralDto,
  PeopleIDDto,
  PeopleVietDto,
  PeoplePHDto,
  PeopleTHDto,
  PeopleMYDto,
};
