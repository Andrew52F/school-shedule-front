"use client"

import { useEffect, useState } from "react"
import type { components } from "@/src/shared/types/api"
import { useGroupSchedule } from "@/src/shared/lib/use-group-schedule"
import { format } from "date-fns"
import { ru } from "date-fns/locale"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/base-components/card"

type Group = components["schemas"]["GroupResponseDto"]

interface GroupScheduleDataProps {
  groups: Group[]
}

export function GroupScheduleData({ groups }: GroupScheduleDataProps) {
  const { groupId, dateFrom, dateTo } = useGroupSchedule()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Пока не смонтирован или нет данных, не показываем ничего
  if (!mounted || !groupId || !dateFrom) {
    return null
  }

  const selectedGroup = groups.find((g) => g.id === groupId)
  const formattedDateFrom = format(new Date(dateFrom), "dd.MM.yyyy", { locale: ru })
  const formattedDateTo = dateTo
    ? format(new Date(dateTo), "dd.MM.yyyy", { locale: ru })
    : null

  return (
    <Card>
      <CardHeader>
        <CardTitle>Выбранные параметры</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p>
          <span className="font-medium">Класс:</span>{" "}
          {selectedGroup?.name || "Не найдена"}
        </p>
        <p>
          <span className="font-medium">Начальная дата:</span> {formattedDateFrom}
        </p>
        {formattedDateTo && (
          <p>
            <span className="font-medium">Конечная дата:</span> {formattedDateTo}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

