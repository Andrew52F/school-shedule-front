"use client"

import React, { useCallback, useEffect, useState, useRef } from "react"
import useSWRInfinite from "swr/infinite"
import type { components } from "@/src/shared/types/api"
import { useGroupSchedule } from "@/src/shared/lib/use-group-schedule"
import { DayScheduleTable } from "@/src/widgets/day-schedule-table"
import { getGroupScheduleAction } from "@/src/features/schedule/actions/get-group-schedule-action"

type Group = components["schemas"]["GroupResponseDto"]
type ScheduleResponse = components["schemas"]["ScheduleResponseDto"]

interface GroupScheduleListProps {
  groups: Group[]
}

const LIMIT = 5

export function GroupScheduleList({ groups }: GroupScheduleListProps) {
  const { groupId, dateFrom, dateTo } = useGroupSchedule()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Функция для получения ключа SWR
  const getKey = useCallback(
    (pageIndex: number, previousPageData: ScheduleResponse | null) => {
      if (!mounted || !groupId || !dateFrom) {
        console.log('@@ getKey: returning null - not mounted or no data', { mounted, groupId, dateFrom })
        return null
      }
      // Если предыдущая страница пустая, не загружаем дальше
      if (previousPageData) {
        if (previousPageData.days.length === 0) {
          console.log('@@ getKey: returning null - previous page empty')
          return null
        }
        // pageIndex начинается с 0, поэтому сравниваем с pageIndex + 1
        // Если текущая страница (pageIndex + 1) больше или равна totalPages, не загружаем
        const nextPage = pageIndex + 1
        if (previousPageData.totalPages < nextPage) {
          console.log('@@ getKey: returning null - reached end', { 
            totalPages: previousPageData.totalPages, 
            nextPage 
          })
          return null
        }
      }
      const key = [groupId, dateFrom, dateTo, pageIndex + 1, LIMIT] as const
      console.log('@@ getKey: returning key', key)
      return key
    },
    [mounted, groupId, dateFrom, dateTo]
  )

  // Функция для загрузки данных
  const fetcher = async ([groupId, dateFrom, dateTo, page, limit]: [
    string,
    string,
    string | null,
    number,
    number
  ]) => {
    const result = await getGroupScheduleAction({
      groupId,
      dateFrom,
      dateTo: dateTo || undefined,
      page,
      limit,
    })
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || "Ошибка загрузки расписания")
  }

  const {
    data,
    error,
    isLoading,
    isValidating,
    size,
    setSize,
  } = useSWRInfinite<ScheduleResponse>(getKey, fetcher, {
    revalidateFirstPage: false,
  })

  // Объединяем все дни из всех страниц
  const allDays = data
    ? data.flatMap((page) => page.days)
    : []

  // Проверяем, есть ли еще страницы
  // isLoadingMore = true только если уже есть данные первой страницы и идет загрузка следующей
  const hasFirstPage = data && data.length > 0 && data[0]
  const isLoadingMore =
    hasFirstPage && (
      isValidating || 
      (size > 0 && data && data.length < size)
    )
  
  const isEmpty = data?.[0]?.days.length === 0
  const lastPage = data && data.length > 0 ? data[data.length - 1] : null
  
  // isReachingEnd = true, если нет данных, нет последней страницы, или достигнут конец
  const isReachingEnd =
    isEmpty ||
    !lastPage ||
    (lastPage && lastPage.totalPages <= size) ||
    (lastPage && lastPage.days.length === 0)

  console.log('@@ data: ',  data);
  console.log('@@ size: ', size);
  console.log('@@ isLoading: ', isLoading);
  console.log('@@ isValidating: ', isValidating);
  console.log('@@ isLoadingMore: ', isLoadingMore);
  console.log('@@ isReachingEnd: ', isReachingEnd);
  console.log('@@ lastPage: ', lastPage);
  if (lastPage) {
    console.log('@@ lastPage.totalPages: ', lastPage.totalPages);
    console.log('@@ lastPage.days.length: ', lastPage.days.length);
  }

  // Ref для последнего элемента списка
  const lastElementRef = useRef<HTMLDivElement>(null)

  // Intersection Observer для отслеживания видимости последнего элемента
  useEffect(() => {
    // Не загружаем следующую страницу, если нет первой страницы или достигнут конец
    if (!hasFirstPage || isReachingEnd || isLoadingMore) return

    const observer = new IntersectionObserver(
      (entries) => {
        const lastEntry = entries[0]
        if (lastEntry.isIntersecting && !isLoadingMore && !isReachingEnd) {
          console.log('@@ Last element visible, loading next page, current size:', size)
          setSize((prevSize) => prevSize + 1)
        }
      },
      {
        root: null,
        rootMargin: '100px', // Начинаем загрузку за 100px до появления элемента
        threshold: 0.1,
      }
    )

    const currentRef = lastElementRef.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [hasFirstPage, isLoadingMore, isReachingEnd, setSize, size])

  // Пока не смонтирован или нет данных, не показываем ничего
  if (!mounted || !groupId || !dateFrom) {
    return null
  }

  const selectedGroup = groups.find((g) => g.id === groupId)

  if (error) {
    return (
      <div className="text-center text-destructive py-3 sm:py-4 text-sm sm:text-base px-2">
        Ошибка загрузки расписания: {error.message}
      </div>
    )
  }

  if (isEmpty && !isLoading) {
    return (
      <div className="text-center text-muted-foreground py-3 sm:py-4 text-sm sm:text-base px-2">
        Расписание не найдено
      </div>
    )
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      <h2 className="text-xl sm:text-2xl font-bold px-1">
        {`${selectedGroup?.name} класс` || "Класс не найден"}
      </h2>

      <div className="space-y-3 sm:space-y-4">
        {allDays.map((day, dayIndex) => {
          const isLastDay = dayIndex === allDays.length - 1
          return (
            <div 
              key={`${day.date}-${dayIndex}`} 
              ref={isLastDay ? lastElementRef : null}
              className={dayIndex < allDays.length - 1 ? "mb-3 sm:mb-4" : ""}
            >
              <DayScheduleTable day={day} variant="group" />
            </div>
          )
        })}
      </div>

      {isLoadingMore && (
        <div className="text-center text-muted-foreground py-3 sm:py-4 text-sm sm:text-base">
          Загрузка...
        </div>
      )}

      {isReachingEnd && allDays.length > 0 && (
        <div className="text-center text-muted-foreground py-3 sm:py-4 text-sm sm:text-base">
          Все данные загружены
        </div>
      )}
    </div>
  )
}

