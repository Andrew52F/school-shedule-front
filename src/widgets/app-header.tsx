"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { SchoolIcon } from "lucide-react"
import type { components } from "@/src/shared/types/api"

import { Button } from "@/src/shared/base-components/button"
import { SidebarTrigger } from "@/src/shared/base-components/sidebar"
import { LoginDialog } from "@/src/features/auth/login-dialog"
import { removeAccessTokenClient } from "@/src/shared/utils/cookies-client"

type Profile = components["schemas"]["ProfileResponseDto"]

interface AppHeaderProps {
  profile?: Profile | null
}

export function AppHeader({ profile }: AppHeaderProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleLoginClick = () => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("auth", "login")
    router.push(`?${params.toString()}`)
  }

  const handleLogoutClick = () => {
    removeAccessTokenClient()
    router.refresh()
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="flex flex-col md:flex-row md:h-14 items-center gap-2 md:gap-4 px-4 w-full py-2 md:py-0">
          <div className="hidden md:block">
            <SidebarTrigger />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto justify-center md:justify-start order-1 md:order-0">
            <SchoolIcon className="h-6 w-6 text-primary" />
            <h1 className="text-lg font-semibold">Школьное расписание</h1>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto md:ml-auto justify-between md:justify-end order-2 md:order-0">
            <SidebarTrigger className="md:hidden" />
            <div className="flex items-center gap-4 ml-auto md:ml-0">
              {profile && (
                <span className="text-sm">
                  {profile.firstName} {profile.lastName}
                </span>
              )}
              <Button variant="outline" onClick={profile ? handleLogoutClick : handleLoginClick}>
                {profile ? "Выйти" : "Войти"}
              </Button>
            </div>
          </div>
        </div>
      </header>
      <LoginDialog />
    </>
  )
}

