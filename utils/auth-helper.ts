import axios from "axios";

const postRefreshToken = (token: string) => {
  const config = useRuntimeConfig();

  return axios.post(
    `${config.public.apiUrl}/auth/get-token`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
};

export { postRefreshToken };
