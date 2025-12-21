// "use client"

import { Suspense } from "react"
import { SidebarProvider, SidebarInset } from "@/src/shared/base-components/sidebar"
import { AppHeaderWrapper } from "@/src/widgets/app-header-wrapper"
import { AppSidebar } from "@/src/widgets/app-sidebar"
import { AppHeader } from "../widgets/app-header"
import { getProfileAction } from "@/src/features/auth/actions/get-profile-action"
import { getAccessTokenServer } from "@/src/shared/utils/cookies-server"

export async function AppLayout({ children }: { children: React.ReactNode }) {
  const accessToken = await getAccessTokenServer()
  let profile = null

  if (accessToken) {
    const result = await getProfileAction()
    if (result.success && result.data) {
      profile = result.data
    }
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen flex-col w-full">
        <AppHeader profile={profile} />
        <div className="relative flex flex-1 overflow-hidden">
          <AppSidebar />
          <SidebarInset className="flex flex-1 flex-col overflow-auto">
            <main className="flex flex-1 flex-col gap-4 p-4">
              {children}
            </main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  )
}

