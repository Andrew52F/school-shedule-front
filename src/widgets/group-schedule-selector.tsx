"use client"

import { useState } from "react"
import type { components } from "@/src/shared/types/api"
import { Button } from "@/src/shared/base-components/button"
import { GroupScheduleForm } from "@/src/widgets/group-schedule-form"

type Group = components["schemas"]["GroupResponseDto"]

interface GroupScheduleSelectorProps {
  groups: Group[]
}

export function GroupScheduleSelector({ groups }: GroupScheduleSelectorProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <>
      <div className="flex justify-center">
        <Button onClick={() => setIsDialogOpen(true)} size="lg">
          Выбрать класс
        </Button>
      </div>

      <GroupScheduleForm
        groups={groups}
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </>
  )
}

