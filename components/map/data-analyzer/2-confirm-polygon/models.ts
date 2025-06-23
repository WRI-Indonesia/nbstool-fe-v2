interface IInputPolygonRes {
  result: {
    message: string;
    session_id?: string;
    area_size: number;
    exceed_size: boolean;
    user_limit: string;
  };
  status_code: number;
}

interface IInputPolygonReq {
  type: string;
  session_id: string;
  geometry: {
    type: string;
    coordinates: number[][][];
  };
}

export type { IInputPolygonRes, IInputPolygonReq };
