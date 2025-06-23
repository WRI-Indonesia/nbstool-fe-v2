interface IBindProjectRes {
  result: {
    document_id: string;
    message: string;
    project_id: string;
    project_name: string;
  };
  status_code: number;
}

export type { IBindProjectRes };
