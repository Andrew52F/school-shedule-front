"use server"

import axiosInstance from "@/src/shared/axiosInstance"
import { getAccessTokenServer } from "@/src/shared/utils/cookies-server"
import type { paths, components } from "@/src/shared/types/api"

type GetProfileOperation = paths["/profile"]["get"]
type ProfileResponse = GetProfileOperation["responses"]["200"]["content"]["application/json"]

export async function getProfileAction(): Promise<{
  success: boolean
  data?: ProfileResponse
  error?: string
}> {
  try {
    const accessToken = await getAccessTokenServer()
    
    if (!accessToken) {
      return {
        success: false,
        error: "Токен не найден",
      }
    }

    const response = await axiosInstance.get<ProfileResponse>("/profile")

    return {
      success: true,
      data: response.data,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Произошла ошибка при получении профиля",
    }
  }
}

