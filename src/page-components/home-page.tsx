"use client"

import Link from "next/link"
import { CalendarIcon, UsersIcon, SchoolIcon } from "lucide-react"
import { Button } from "@/src/shared/base-components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/shared/base-components/card"

export function HomePage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-4xl space-y-6 sm:space-y-8">
        {/* Заголовок и описание */}
        <div className="text-center space-y-3 sm:space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <SchoolIcon className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-primary shrink-0" />
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              Школьное расписание
            </h1>
          </div>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Удобная система для просмотра расписания занятий. Выберите нужный раздел для просмотра расписания класса или учителя.
          </p>
        </div>

        {/* Карточки с ссылками */}
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  <UsersIcon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg sm:text-xl md:text-2xl">
                    Расписание класса
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm mt-1">
                    Просмотр расписания занятий для выбранного класса
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <Button asChild className="w-full text-sm sm:text-base whitespace-normal h-auto min-h-9 py-2" size="default" variant="default">
                <Link href="/schedule/group" className="block text-center">
                  Перейти <br/>
                  к расписанию класса
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  <CalendarIcon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg sm:text-xl md:text-2xl">
                    Расписание учителя
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm mt-1">
                    Просмотр расписания занятий для выбранного учителя
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <Button asChild className="w-full text-sm sm:text-base whitespace-normal h-auto min-h-9 py-2" size="default" variant="outline">
                <Link href="/schedule/teacher" className="block text-center">
                  Перейти <br/>
                  к расписанию учителя
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

