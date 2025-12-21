"use client"

import { SidebarProvider, SidebarInset } from "@/src/shared/base-components/sidebar"
import { AppHeader } from "@/src/widgets/app-header"
import { AppSidebar } from "@/src/widgets/app-sidebar"

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex h-screen flex-col w-full">
        <AppHeader />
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

