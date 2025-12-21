import axios, {
  type AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

const addAuthorizationHeader = (
  req: InternalAxiosRequestConfig,
  accessToken: string,
): void => {
  req.headers.Authorization = `Bearer ${accessToken}`;
};

const cookiesInterceptor = async (
  req: InternalAxiosRequestConfig,
): Promise<InternalAxiosRequestConfig> => {
  const isServer = typeof window === "undefined";

  if (isServer) {
    try {
      const { getAccessTokenServer } = await import("./utils/cookies-server");
      const accessToken = await getAccessTokenServer();

      if (accessToken) {
        addAuthorizationHeader(req, accessToken);
      }
    } catch {}
  } else {
    try {
      const { getAccessTokenClient } = await import("./utils/cookies-client");
      const accessToken = getAccessTokenClient();
      if (accessToken) {
        addAuthorizationHeader(req, accessToken);
      }
    } catch {}
  }

  return req;
};

const errorInterceptor = async (error: AxiosError) => {
  const isClient = typeof window !== "undefined";
  const is401Error = error.response?.status === 401 || error?.status === 401;

  console.log("[Axios Global Error]", error);

  // При 401 ошибке на клиенте, чистим куку
  if (isClient) {
    if (is401Error) {
      try {
        const { removeAccessTokenClient } = await import(
          "./utils/cookies-client"
        );
        removeAccessTokenClient();
      } catch (error) {
        console.log("axios error interceptor error", error);
      }
    }
  }

  return Promise.reject(error);
};

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
});

axiosInstance.interceptors.request.use(cookiesInterceptor);
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  errorInterceptor,
);

export default axiosInstance;
