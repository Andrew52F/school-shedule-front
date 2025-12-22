"use server"

import axiosInstance from "@/src/shared/axiosInstance"
import type { paths, components } from "@/src/shared/types/api"

type GetScheduleByGroupOperation = paths["/schedule/group/{groupId}"]["get"]
type ScheduleResponse = GetScheduleByGroupOperation["responses"]["200"]["content"]["application/json"]

interface GetGroupScheduleParams {
  groupId: string
  dateFrom?: string
  dateTo?: string
  page?: number
  limit?: number
}

export async function getGroupScheduleAction(
  params: GetGroupScheduleParams
): Promise<{
  success: boolean
  data?: ScheduleResponse
  error?: string
}> {
  try {
    const { groupId, dateFrom, dateTo, page, limit } = params
    const queryParams = new URLSearchParams()
    
    if (dateFrom) queryParams.append("dateFrom", dateFrom)
    if (dateTo) queryParams.append("dateTo", dateTo)
    if (page) queryParams.append("page", page.toString())
    if (limit) queryParams.append("limit", limit.toString())

    const queryString = queryParams.toString()
    const url = `/schedule/group/${groupId}${queryString ? `?${queryString}` : ""}`

    const response = await axiosInstance.get<ScheduleResponse>(url)

    return {
      success: true,
      data: response.data,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Произошла ошибка при получении расписания",
    }
  }
}

