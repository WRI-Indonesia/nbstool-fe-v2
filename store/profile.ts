import { UseQueryReturnType, useQuery } from "@tanstack/vue-query";
import axios from "axios";
import { defineStore } from "pinia";

type ProfileData = {
  email: string;
  name: string;
  organization_type_id: number;
  organization_name: string;
  permission_policy: number;
  avatar: string;
  role: string;
  phone: string;
  address: string;
  city: string;
  country: string;
};

type UseProfileStoreType = {
  query: UseQueryReturnType<ProfileData, unknown> | null;
};

const getter = async (url: string, data: Object): Promise<ProfileData> =>
  await axios.get(url, data).then((res) => res?.data);

export const useProfileStore = defineStore("profile", {
  state: (): UseProfileStoreType => {
    return {
      query: null,
    };
  },
  actions: {
    initQuery(apiUrl: string, token: string) {
      this.$state.query = useQuery<ProfileData>({
        queryKey: ["profile-data"],
        queryFn: () =>
          getter(`${apiUrl}/users/account`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
      });
    },
  },
});
