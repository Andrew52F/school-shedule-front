"use client"

import { useState, useEffect } from "react"
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { format } from "date-fns"
import type { components } from "@/src/shared/types/api"

import { Button } from "@/src/shared/base-components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/src/shared/base-components/dialog"
import { ControlledGroupSelect } from "@/src/widgets/form-components/controlled-group-select"
import { ControlledDatePicker } from "@/src/widgets/form-components/controlled-date-picker"
import { useGroupSchedule } from "@/src/shared/lib/use-group-schedule"

type Group = components["schemas"]["GroupResponseDto"]

const formSchema = z.object({
  groupId: z.string({ required_error: "Класс обязателен для выбора" }).min(1, "Выберите класс"),
  dateFrom: z.date({ required_error: "Начальная дата обязательна" }),
  dateTo: z.date().optional(),
}).refine((data) => !data.dateTo || data.dateTo >= data.dateFrom, {
  message: "Конечная дата должна быть позже начальной",
  path: ["dateTo"],
})

type FormData = z.infer<typeof formSchema>

interface GroupScheduleFormProps {
  groups: Group[]
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

export function GroupScheduleForm({ groups, isOpen, onOpenChange }: GroupScheduleFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { groupId, dateFrom, dateTo, setGroupSchedule } = useGroupSchedule()

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      groupId: groupId || "",
      dateFrom: dateFrom ? new Date(dateFrom) : undefined,
      dateTo: dateTo ? new Date(dateTo) : undefined,
    },
  })

  // Обновляем значения формы при изменении данных в store
  useEffect(() => {
    if (groupId && dateFrom) {
      form.reset({
        groupId,
        dateFrom: new Date(dateFrom),
        dateTo: dateTo ? new Date(dateTo) : undefined,
      })
    }
  }, [groupId, dateFrom, dateTo, form])

  const {
    handleSubmit,
    formState: { isValid },
    reset,
  } = form

  const onSubmit = async (data: FormData) => {
    setIsLoading(true)
    setError(null)

    try {
      const formattedDateFrom = format(data.dateFrom, "yyyy-MM-dd")
      const formattedDateTo = data.dateTo ? format(data.dateTo, "yyyy-MM-dd") : undefined
      console.log('@@ data: ', {
        groupId: data.groupId,
        dateFrom: formattedDateFrom,
        dateTo: formattedDateTo,
      })

      setGroupSchedule({
        groupId: data.groupId,
        dateFrom: formattedDateFrom,
        dateTo: formattedDateTo,
      })

      onOpenChange(false)
      reset()
    } catch (err) {
      setError("Произошла неизвестная ошибка")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent 
        className="sm:max-w-[425px]"
        onInteractOutside={(e) => {
          const target = e.target as HTMLElement
          // Если клик был по popover, не закрываем диалог
          if (target.closest('[data-slot="popover-content"]')) {
            e.preventDefault()
          }
        }}
      >
        <DialogHeader>
          <DialogTitle>Выбор класса</DialogTitle>
          <DialogDescription>
            Выберите класс и период для просмотра расписания
          </DialogDescription>
        </DialogHeader>

        <FormProvider {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <ControlledGroupSelect
              name="groupId"
              label="Класс"
              groups={groups}
              id="group"
            />

            <div className="grid grid-cols-2 gap-4">
              <ControlledDatePicker
                name="dateFrom"
                label="Начальная дата"
                id="dateFrom"
              />

              <ControlledDatePicker
                name="dateTo"
                label="Конечная дата"
                id="dateTo"
              />
            </div>

            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}

            <DialogFooter>
              <Button type="submit" disabled={!isValid || isLoading} className="w-full">
                {isLoading ? "Выбрать..." : "Выбрать"}
              </Button>
            </DialogFooter>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  )
}

