"use server"

import axiosInstance from "@/src/shared/axiosInstance"
import type { components } from "@/src/shared/types/api"

type GroupResponseDto = components["schemas"]["GroupResponseDto"]
type GroupsResponse = GroupResponseDto[]

export async function getGroupsAction(): Promise<{
  success: boolean
  data?: GroupsResponse
  error?: string
}> {
  try {
    const response = await axiosInstance.get<GroupsResponse>("/groups")

    return {
      success: true,
      data: response.data,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Произошла ошибка при получении списка класса",
    }
  }
}

