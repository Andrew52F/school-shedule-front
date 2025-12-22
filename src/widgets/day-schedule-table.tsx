"use client"

import { format } from "date-fns"
import { ru } from "date-fns/locale"
import type { components } from "@/src/shared/types/api"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/shared/base-components/table"

type DaySchedule = components["schemas"]["DayScheduleDto"]
type LessonDetail = components["schemas"]["LessonDetailDto"]

type ScheduleVariant = "group" | "teacher" | "all"

interface DayScheduleTableProps {
  day: DaySchedule
  variant?: ScheduleVariant
}

// Форматирование времени из ISO строки
const formatTime = (dateTime: string) => {
  const date = new Date(dateTime)
  return format(date, "HH:mm", { locale: ru })
}

// Форматирование даты
const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return format(date, "dd.MM.yyyy - EEEE", { locale: ru })
}

// Определение типа занятия (Лек, Прак и т.д.)
const getLessonType = (lesson: LessonDetail) => {
  // Здесь можно добавить логику определения типа занятия
  // Пока возвращаем пустую строку или можно использовать данные из subject
  return ""
}

export function DayScheduleTable({ day, variant = "all" }: DayScheduleTableProps) {
  const showGroupColumn = variant === "teacher" || variant === "all"
  const showTeacherColumn = variant === "group" || variant === "all"

  return (
    <div className="space-y-2">
      <h3 className="text-base sm:text-lg font-semibold px-1">{formatDate(day.date)}</h3>
      <div className="overflow-x-auto -mx-1 sm:mx-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[90px] sm:w-[120px] text-xs sm:text-sm max-[470px]:p-2 truncate">Время</TableHead>
              <TableHead className="text-xs sm:text-sm min-w-[100px] sm:min-w-[180px] max-[470px]:p-2 truncate">Предмет</TableHead>
              {showGroupColumn && (
                <TableHead className="w-[100px] sm:w-[150px] text-xs sm:text-sm max-[470px]:p-2 truncate">Класс</TableHead>
              )}
              <TableHead className="w-[70px] sm:w-[100px] text-xs sm:text-sm max-[470px]:p-2 truncate">Кабинет</TableHead>
              {showTeacherColumn && (
                <TableHead className="text-xs sm:text-sm min-w-[80px] sm:min-w-[100px] max-[470px]:p-2 truncate">Преподаватель</TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {day.lessons.map((lesson) => {
              const startTime = formatTime(lesson.dateTime)
              // Вычисляем время окончания (обычно урок длится 90 минут)
              const endTime = format(
                new Date(new Date(lesson.dateTime).getTime() + 90 * 60000),
                "HH:mm",
                { locale: ru }
              )

              return (
                <TableRow key={lesson.id}>
                  <TableCell className="font-medium text-xs sm:text-sm max-[470px]:p-2 max-[800px]:p-2">
                    <div className="max-[800px]:flex max-[800px]:flex-col">
                      <span className="max-[800px]:block truncate max-[800px]:mb-0.5 min-[800px]:inline">{startTime}</span>
                      <span className="hidden min-[800px]:inline min-[800px]:mx-1">-</span>
                      <span className="max-[800px]:block truncate min-[800px]:inline min-[800px]:ml-1">{endTime}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs sm:text-sm max-[470px]:p-2 truncate" title={lesson.subject.name}>
                    {lesson.subject.name}
                  </TableCell>
                  {showGroupColumn && (
                    <TableCell className="text-xs sm:text-sm max-[470px]:p-2 truncate" title={lesson.group.name}>
                      {getLessonType(lesson) && `(${getLessonType(lesson)}, `}
                      {lesson.group.name}
                      {getLessonType(lesson) && ")"}
                    </TableCell>
                  )}
                  <TableCell className="text-xs sm:text-sm max-[470px]:p-2 truncate" title={String(lesson.classroom.fullNumber)}>
                    {lesson.classroom.fullNumber}
                  </TableCell>
                  {showTeacherColumn && (
                    <TableCell className="text-xs sm:text-sm max-[470px]:p-2">
                      <div className="max-[800px]:flex max-[800px]:flex-col">
                        <span className="max-[800px]:block truncate max-[800px]:mb-0.5 min-[800px]:inline">{lesson.teacher.firstName}</span>
                        <span className="max-[800px]:block truncate min-[800px]:inline min-[800px]:ml-1">{lesson.teacher.lastName}</span>
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

