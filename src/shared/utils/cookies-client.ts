import Cookies from "js-cookie";

export const getAccessTokenClient = (): string | null => {
  const accessToken = Cookies.get("accessToken");
  return accessToken || null;
};

export const setAccessTokenClient = (token: string) => {
  Cookies.set("accessToken", token, {
    expires: 7, // 7 дней
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });
};

export const removeAccessTokenClient = () => {
  Cookies.remove("accessToken");
};
