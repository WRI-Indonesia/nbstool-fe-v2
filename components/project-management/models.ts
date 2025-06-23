interface IProject {
  aoi_area: number;
  aoi_country: string;
  aoi_province: string;
  project_id: string;
  project_name: string;
}

interface IUserDetail {
  user_email: string;
  user_fullname: string;
  user_org_name: string;
  user_org_type: string;
}

interface IProjectListAndUserDetail {
  result: {
    projects: IProject[];
    user: IUserDetail;
  };
  status_code: number;
}

interface IProjectDocument {
  document_id: string;
  document_type: string;
  document_status: string;
  document_name: string;
  project_id: string;
}

interface IUpdateProjectName {
  name: string;
}

export type {
  IProjectListAndUserDetail,
  IProject,
  IUserDetail,
  IProjectDocument,
  IUpdateProjectName,
};
