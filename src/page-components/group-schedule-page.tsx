import { getGroupsAction } from "@/src/features/schedule/actions/get-groups-action"
import { GroupScheduleSelector } from "@/src/widgets/group-schedule-selector"
import { GroupScheduleList } from "@/src/widgets/group-schedule-list"

export async function GroupSchedulePage() {
  const result = await getGroupsAction()
  const groups = result.success && result.data ? result.data : []

  return (
    <div className="flex flex-col">
      <div className="w-full max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Расписание класса</h1>
          <p className="text-muted-foreground">
            Выберите класс и период для просмотра расписания занятий
          </p>
        </div>

        <GroupScheduleSelector groups={groups} />

        <GroupScheduleList groups={groups} />
      </div>
    </div>
  )
}

