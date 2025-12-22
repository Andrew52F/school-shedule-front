"use client"

import { CalendarIcon, UsersIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/src/shared/base-components/sidebar"

export function AppSidebar() {
  const pathname = usePathname()

  const navItems = [
    {
      title: "Расписание класса",
      url: "/schedule/group",
      icon: UsersIcon,
    },
    {
      title: "Расписание учителя",
      url: "/schedule/teacher",
      icon: CalendarIcon,
    },
  ]

  return (
    <Sidebar className="[&_[data-sidebar=sidebar-container]]:top-14 [&_[data-sidebar=sidebar-container]]:h-[calc(100vh-3.5rem)] pt-[56px]">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Навигация</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                  >
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}

