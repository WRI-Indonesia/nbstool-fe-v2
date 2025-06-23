interface ClimateResDto {
  result: {
    climate: ClimateDto;
  };
}

interface ClimateDto {
  burned_area: {
    burn_area: number;
    burn_frequency: number;
    graph_data: number[];
  };
  carbon_storage: {
    aboveground_percent?: string;
    aboveground_number?: string;
    belowground_percent?: string;
    belowground_number?: string;
    carbon_storage?: string;
    carbon_storage_plain?: string;
    other_source?: string;
    other_source_plain?: string;
    soil_number?: string;
    soil_percent?: string;
  };
  precipitation: {
    graph_data: number[];
    max: string;
    mean: string;
    min: string;
  };
  temperature: {
    graph_data: number[];
    max: string;
    mean: string;
    min: string;
  };
}

export type { ClimateResDto, ClimateDto };
