interface NatureDto {
  flii: {
    index: string;
    integrity: string;
    meaning: string;
  };
  kba: {
    area_ha: string;
    kba_name: string;
  };
  richness: {
    desc: string;
    endangered: number;
    species: number;
  };
  wildlife: {
    amphibi: number;
    bird: number;
    mammal: number;
    marine_fish: number;
    reptile: number;
    sum_all: number;
  };
  tcl: {
    items: {
      area: string;
      tcl_areas: "scl_species" | "scl_survey" | "scl_survey_fragment";
    }[];
    text: string;
  };
}

interface NatureResDto {
  result: {
    nature: NatureDto;
  };
}

export type { NatureResDto, NatureDto };
