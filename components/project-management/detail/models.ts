import { Coordinate } from "ol/coordinate";
import { ClimateDto } from "~/components/map/data-analyzer/3-current-condition/climate";
import { NatureDto } from "~/components/map/data-analyzer/3-current-condition/nature";
import { PeopleDto } from "~/components/map/data-analyzer/3-current-condition/people";
import { SiteInformationDto } from "~/components/map/data-analyzer/3-current-condition/site-information";
import { BenefitDto } from "~/components/map/data-analyzer/4-benefit";

interface IProjectDetailConditionAndBenefit {
  result: {
    benefit: BenefitDto;
    climate: ClimateDto;
    nature: NatureDto;
    people: PeopleDto;
    polygon: Coordinate[];
    session_id: string;
    site_information: SiteInformationDto;
  };
}

interface IProjectDetail {
  result: {
    area_of_interest: string;
    estimated_unplanned_deforestation: number;
    intervention_type: ("Avoided Deforestation" | "Ecosystem Restoration")[];
    polygon: {
      coordinates: Coordinate[][] | Coordinate[][][];
      type: string;
    };
    project_area: number;
    project_duration: number;
    project_name: string;
    restoration_target: string[];
  };
  status_code: number;
}

export type { IProjectDetailConditionAndBenefit, IProjectDetail };
