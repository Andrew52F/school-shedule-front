"use client"

import { Controller, useFormContext } from "react-hook-form"

import { Input } from "@/src/shared/base-components/input"
import { Label } from "@/src/shared/base-components/label"
import { cn } from "@/src/shared/lib/utils"

interface ControlledInputProps {
  name: string
  label?: string
  type?: string
  placeholder?: string
  id?: string
}

export function ControlledInput({
  name,
  label,
  type = "text",
  placeholder,
  id,
}: ControlledInputProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext()

  const fieldErrors = errors[name as keyof typeof errors]
  const hasError = !!fieldErrors

  return (
    <div className="space-y-2">
      {label && <Label htmlFor={id || name}>{label}</Label>}
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div className="space-y-1">
            <Input
              id={id || name}
              type={type}
              placeholder={placeholder}
              aria-invalid={hasError}
              className={cn(
                hasError && "border-destructive focus-visible:ring-destructive/20"
              )}
              {...field}
              value={field.value ?? ""}
            />
            {hasError && (
              <p className="text-sm text-destructive">
                {fieldErrors?.message as string}
              </p>
            )}
          </div>
        )}
      />
    </div>
  )
}

