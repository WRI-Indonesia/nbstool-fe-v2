import { QueryKey, queryOptions, useQuery } from "@tanstack/vue-query";
import axios, { AxiosRequestConfig } from "axios";
import {
  IProjectDocument,
  IProjectListAndUserDetail,
} from "~/components/project-management/models";
import { useAuthStore } from "~/store/auth";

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

type LocationSearchPostParams = {
  filter: string;
};

type InterventionType = "Avoided deforestation" | "Ecosystem restoration";

type ResInterventionType = {
  result: InterventionType[];
};

export interface SearchLocationItem {
  location_name: string;
  location_type: string;
  location_value: string;
}

const axiosInstance = axios;

const getter = async <T>(url: string, data: Object): Promise<T> =>
  await axiosInstance
    .get(url, data)
    .then((res) => res?.data)
    .catch((error) => {
      const { $toast } = useNuxtApp();
      $toast.error(`Failed to get data: ${error.message}`);

      throw new Error(error.message);
    });

// const poster = async <T>(
//   url: string,
//   data: Object,
//   config: AxiosRequestConfig,
// ): Promise<T> =>
//   await axios
//     .post(url, data, config)
//     .then((res) => res?.data)
//     .catch((error) => {
//       const { $toast } = useNuxtApp();
//       $toast.error(`Failed to get data: ${error.message}`);

//       throw new Error(error.message);
//     });

const useProfileQuery = (
  baseUrl: string,
  queryConfig: Object = {},
  apiKey: MaybeRef<QueryKey> = ["profile-data"],
) => {
  const auth = useAuthStore();

  axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (
        error?.response?.status === 401 &&
        error?.config?.url !== "/nbstool-api/auth/get-token"
      ) {
        const { email = "", userId = "", refreshToken } = auth.getData();

        if (refreshToken) {
          const newTokenRequest = await postRefreshToken(refreshToken);

          auth.onLogin(
            newTokenRequest.data.access_token,
            newTokenRequest.data.refresh_token,
            email,
            userId,
          );

          const tempConfig = {
            ...error.config,
            headers: {
              ...error.config.headers,
              Authorization: `Bearer ${newTokenRequest.data.access_token}`,
            },
          };
          return axios(tempConfig);
        }
      }

      return Promise.reject(error);
    },
  );

  const config = queryOptions<ProfileData, Error, ProfileData, QueryKey>({
    queryKey: apiKey,
    queryFn: () => {
      const token = computed(() => auth.getData().token).value;

      return getter(`${baseUrl}/users/account`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    },
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    enabled: computed(() => auth.getData().isLoggedIn),
    ...queryConfig,
  });

  return useQuery(config);
};

const useProjectListQuery = (
  baseUrl: string,
  config: AxiosRequestConfig = {},
  queryConfig: Object = {},
  apiKey: MaybeRef<QueryKey> = ["project-list"],
) => {
  const auth = useAuthStore();

  const queryConf = queryOptions<
    IProjectListAndUserDetail,
    Error,
    IProjectListAndUserDetail,
    QueryKey
  >({
    queryKey: apiKey,
    queryFn: () => {
      return getter(
        `${baseUrl}/projects/list?${new URLSearchParams({ user_id: auth.getData().userId || "" }).toString()}`,
        config,
      );
    },
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    enabled: computed(() => auth.getData().isLoggedIn),
    ...queryConfig,
  });

  return useQuery(queryConf);
};

const useProjectDocumentationListQuery = (
  baseUrl: string,
  data: { project_id: string } = { project_id: "" },
  config: AxiosRequestConfig = {},
  queryConfig: Object = {},
  apiKey: MaybeRef<QueryKey> = ["project-documentation"],
) => {
  const auth = useAuthStore();

  const queryConf = queryOptions<
    IProjectDocument[],
    Error,
    IProjectDocument[],
    QueryKey
  >({
    queryKey: apiKey,
    queryFn: () => {
      return getter<IProjectDocument[]>(
        `${baseUrl}/projects/documents?${new URLSearchParams({ ...data }).toString()}`,
        config,
      );
    },
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    enabled: computed(() => auth.getData().isLoggedIn),
    ...queryConfig,
  });

  return useQuery(queryConf);
};

const useInterventionType = (
  baseUrl: string,
  data: { session_id: string } = { session_id: "" },
  config: AxiosRequestConfig = {},
  queryConfig: Object = {},
  apiKey: MaybeRef<QueryKey> = ["intervention-type"],
) => {
  // const auth = useAuthStore();

  const queryConf = queryOptions<
    ResInterventionType,
    Error,
    ResInterventionType,
    QueryKey
  >({
    queryKey: apiKey,
    queryFn: () => {
      return getter(
        `${baseUrl}/geos/feature/intervention-eligibility?${new URLSearchParams(data).toString()}`,
        config,
      );
    },
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: false,
    // enabled: computed(() => auth.getData().isLoggedIn),
    ...queryConfig,
  });

  return useQuery(queryConf);
};

const useSearchLocationMutation = (
  baseUrl: string,
  config: AxiosRequestConfig = {},
  queryConfig: Object = {},
  apiKey: MaybeRef<QueryKey> = ["location-search-list"],
) => {
  return useMutation({
    mutationKey: apiKey,
    mutationFn: (data: LocationSearchPostParams) => {
      // return poster<SearchLocationItem[]>(
      //   `${baseUrl}/geos/map/location`,
      //   { ...data },
      //   config,
      // );
      return getter<SearchLocationItem[]>(
        `${baseUrl}/geos/map/location?${new URLSearchParams(data).toString()}`,
        config,
      );
    },
    ...queryConfig,
  });
};

export {
  useProfileQuery,
  useProjectListQuery,
  useSearchLocationMutation,
  useInterventionType,
  useProjectDocumentationListQuery,
};
