"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import { AdminUser } from "./admin-user";
import { menu, selectedPageUrl } from "./utils";

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <h1 className="p-4 text-2xl font-bold text-white bg-primary">
        Admin Panel
      </h1>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup>
          {menu.map(
            (item) =>
              item.show && (
                <Fragment key={item.title}>
                  <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {item.lists.map((item) => (
                        <SidebarMenuItem key={item.page}>
                          <Link href={item.url}>
                            <SidebarMenuButton
                              className={cn(
                                "py-4.5 rounded-sm ",
                                selectedPageUrl(item.url, pathname) &&
                                  "text-primary hover:text-primary active:text-primary"
                              )}
                            >
                              <item.icon />
                              <span>{item.page}</span>
                            </SidebarMenuButton>
                          </Link>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </Fragment>
              )
          )}
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <AdminUser />
      </SidebarFooter>
    </Sidebar>
  );
}
