import { Coordinate } from "ol/coordinate";

interface MapUploadResDto {
  message: string;
  selected_polygon: {
    session_id?: string;
    features: {
      geometry: {
        coordinates: Coordinate[][] | Coordinate[][][];
        type: string;
      };
      id: number;
      properties: Object;
      type: string;
    }[];
    type: string;
  };
}

export type { MapUploadResDto };
