"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { Controller, useFormContext } from "react-hook-form"
import { format } from "date-fns"
import { ru } from "date-fns/locale"
import { CalendarIcon } from "lucide-react"
import { Label } from "@/src/shared/base-components/label"
import { Button } from "@/src/shared/base-components/button"
import { Calendar } from "@/src/shared/base-components/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/src/shared/base-components/popover"
import { cn } from "@/src/shared/lib/utils"

interface ControlledDatePickerProps {
  name: string
  label: string
  id?: string
}

export function ControlledDatePicker({
  name,
  label,
  id,
}: ControlledDatePickerProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext()

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const [isOpen, setIsOpen] = React.useState(false)
          const [mounted, setMounted] = React.useState(false)
          
          React.useEffect(() => {
            setMounted(true)
          }, [])
          
          const overlayRef = React.useRef<HTMLDivElement>(null)
          
          React.useEffect(() => {
            if (isOpen && overlayRef.current) {
              // Блокируем pointer-events на overlay диалога
              const dialogOverlay = document.querySelector('[data-slot="dialog-overlay"]') as HTMLElement
              if (dialogOverlay) {
                dialogOverlay.style.pointerEvents = 'none'
              }
              
              // Перехватываем событие на фазе capture до того, как оно дойдет до Dialog
              const handlePointerDown = (e: PointerEvent) => {
                const target = e.target as HTMLElement
                // Проверяем, не является ли цель частью popover
                const isPopoverElement = target.closest('[data-slot="popover-content"]')
                // Если клик был по overlay datepicker или вне popover, останавливаем всплытие
                if (!isPopoverElement) {
                  e.stopPropagation()
                  e.stopImmediatePropagation()
                }
              }
              
              // Добавляем обработчик на фазе capture
              document.addEventListener('pointerdown', handlePointerDown, true)
              
              // Обработчик для закрытия при клике на overlay
              const overlay = overlayRef.current
              const handleClick = () => {
                setIsOpen(false)
              }
              overlay.addEventListener('click', handleClick)
              
              return () => {
                document.removeEventListener('pointerdown', handlePointerDown, true)
                overlay.removeEventListener('click', handleClick)
                // Восстанавливаем pointer-events на overlay диалога
                if (dialogOverlay) {
                  dialogOverlay.style.pointerEvents = ''
                }
              }
            }
          }, [isOpen])
          
          return (
            <>
              {mounted && isOpen && createPortal(
                <div 
                  ref={overlayRef}
                  className="fixed inset-0 z-60 bg-transparent pointer-events-auto data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
                  style={{ pointerEvents: 'auto' }}
                />,
                document.body
              )}
              <Popover open={isOpen} onOpenChange={setIsOpen}>
                <PopoverTrigger asChild>
                  <Button
                    id={id}
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {field.value ? (
                      format(field.value, "dd.MM.yyyy", { locale: ru })
                    ) : (
                      <span>Выберите дату</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent 
                  className="w-auto p-0 z-100" 
                  align="start"
                  onClick={(e) => {
                    e.stopPropagation()
                  }}
                >
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={(date) => {
                      field.onChange(date)
                      setIsOpen(false)
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </>
          )
        }}
      />
      {errors[name] && (
        <p className="text-sm text-destructive">
          {errors[name]?.message as string}
        </p>
      )}
    </div>
  )
}

