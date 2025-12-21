"use server"

import axios from "@/src/shared/axiosInstance"
import type { paths, components } from "@/src/shared/types/api"

type LoginRequest = components["schemas"]["LoginDto"]

type LoginOperation = paths["/auth/login"]["post"]
type LoginResponse200 = LoginOperation["responses"]["200"]["content"]["application/json"]

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

export async function loginAction(data: LoginRequest): Promise<{
  success: boolean
  error?: string
  accessToken?: string
  data?: LoginResponse200
}> {
  try {
    const response = await axios.post<LoginResponse200>(
      `${API_URL}/auth/login`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    )

    return {
      success: true,
      accessToken: response.data.access_token,
      data: response.data,
    }
  } catch (error) {

    return {
      success: false,
      error: error instanceof Error ? error.message : "Произошла неизвестная ошибка",
    }
  }
}

