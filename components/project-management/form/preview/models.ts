interface IProjectTemplateRes {
  user?: {
    fullname?: string;
    phone?: string;
    email?: string;
  };
  section_1?: {
    doc_issued?: string;
    doc_version?: string;
    ghg_end?: string;
    ghg_start?: string;
    project_country?: string;
    project_end?: string;
    project_name?: string;
    project_proponent?: {
      contact_name?: string;
      email?: string;
      extension?: string;
      org_name?: string;
      phone?: string;
    }[];
    project_province?: string;
    project_start?: string;
    validation_contact_name?: string;
    validation_email?: string;
    validation_extension?: string;
    validation_org_name?: string;
    validation_phone?: string;
  };
}
interface IProjectFrontServiceDocRead {
  data: string;
}

export type { IProjectTemplateRes, IProjectFrontServiceDocRead };
