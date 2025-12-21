"use client"

import { SchoolIcon } from "lucide-react"
import Link from "next/link"

import { Button } from "@/src/shared/base-components/button"
import { SidebarTrigger } from "@/src/shared/base-components/sidebar"

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center gap-4 px-4">
        <SidebarTrigger />
        
        <div className="flex items-center gap-2">
          <SchoolIcon className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-semibold">Школьное расписание</h1>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/login">Войти</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}

