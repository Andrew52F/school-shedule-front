"use client"

import { useState } from "react"
import { Controller, useFormContext } from "react-hook-form"
import { EyeIcon, EyeOffIcon } from "lucide-react"

import { Input } from "@/src/shared/base-components/input"
import { Label } from "@/src/shared/base-components/label"
import { cn } from "@/src/shared/lib/utils"

interface ControlledPasswordInputProps {
  name: string
  label?: string
  placeholder?: string
  id?: string
}

export function ControlledPasswordInput({
  name,
  label,
  placeholder,
  id,
}: ControlledPasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false)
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
            <div className="relative">
              <Input
                id={id || name}
                type={showPassword ? "text" : "password"}
                placeholder={placeholder}
                aria-invalid={hasError}
                className={cn(
                  "pr-10",
                  hasError && "border-destructive focus-visible:ring-destructive/20"
                )}
                {...field}
                value={field.value ?? ""}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOffIcon className="h-4 w-4" />
                ) : (
                  <EyeIcon className="h-4 w-4" />
                )}
              </button>
            </div>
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

