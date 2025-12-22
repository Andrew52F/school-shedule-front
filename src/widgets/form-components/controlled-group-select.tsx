"use client"

import { Controller, useFormContext } from "react-hook-form"
import type { components } from "@/src/shared/types/api"
import { Label } from "@/src/shared/base-components/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/shared/base-components/select"

type Group = components["schemas"]["GroupResponseDto"]

interface ControlledGroupSelectProps {
  name: string
  label: string
  groups: Group[]
  id?: string
}

export function ControlledGroupSelect({
  name,
  label,
  groups,
  id,
}: ControlledGroupSelectProps) {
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
        render={({ field }) => (
          <Select
            value={field.value || ""}
            onValueChange={(value) => field.onChange(value)}
          >
            <SelectTrigger id={id}>
              <SelectValue placeholder="Выберите класс" />
            </SelectTrigger>
            <SelectContent>
              {groups.map((group) => (
                <SelectItem key={group.id} value={group.id}>
                  {group.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      {errors[name] && (
        <p className="text-sm text-destructive">
          {errors[name]?.message as string}
        </p>
      )}
    </div>
  )
}

