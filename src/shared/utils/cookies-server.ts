"use server";

import { cookies } from "next/headers";

export const getAccessTokenServer = async (): Promise<string | null> => {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  return accessToken || null;
};
