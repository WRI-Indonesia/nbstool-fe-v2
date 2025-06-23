interface GetUserResDto {
  email: string;
  name: string;
  organization_type_id: number;
  organization_name: string;
  permission_policy: number;
  avatar: string;
}

interface ProfileFormValues {
  full_name: string;
  email: string;
  organization_type: string;
  organization: string;
  role: string;
  phone: string;
  address: string;
  city: string;
  country: string;
}

export type { GetUserResDto, ProfileFormValues };
