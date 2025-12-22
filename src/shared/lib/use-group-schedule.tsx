"use client"

import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type { components } from "@/src/shared/types/api"

type ScheduleResponse = components["schemas"]["ScheduleResponseDto"]

interface GroupScheduleState {
  groupId: string | null
  dateFrom: string | null
  dateTo: string | null
  schedule: ScheduleResponse | null
  setGroupSchedule: (params: {
    groupId: string
    dateFrom: string
    dateTo?: string
    schedule?: ScheduleResponse | null
  }) => void
  clearGroupSchedule: () => void
}

export const useGroupSchedule = create<GroupScheduleState>()(
  persist(
    (set) => ({
      groupId: null,
      dateFrom: null,
      dateTo: null,
      schedule: null,
      setGroupSchedule: (params) => {
        set({
          groupId: params.groupId,
          dateFrom: params.dateFrom,
          dateTo: params.dateTo || null,
          schedule: params.schedule ?? null,
        })
      },
      clearGroupSchedule: () => {
        set({
          groupId: null,
          dateFrom: null,
          dateTo: null,
          schedule: null,
        })
      },
    }),
    {
      name: "group-schedule-storage",
      storage: createJSONStorage(() => {
        if (typeof window !== "undefined") {
          return sessionStorage
        }
        // Возвращаем mock storage для SSR
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
          length: 0,
          clear: () => {},
          key: () => null,
        } as Storage
      }),
    }
  )
)

