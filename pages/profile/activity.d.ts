interface ActivityObject {
  activity_type: string;
  created_at: string;
  description: string;
}

interface GetActivityResDto {
  data: Array<ActivityObject>;
  total_records?: number;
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

export type { GetActivityResDto, ProfileFormValues, ActivityObject };
