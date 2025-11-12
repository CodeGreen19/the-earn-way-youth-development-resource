"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { menu as menuLists } from "./utils";

export default function AdminHeader() {
  const pathname = usePathname();

  // find the matching title and page name

  let breadcrumbPage = "";
  let breadcrumbTitle = "";
  menuLists.forEach((menu) => {
    const selected = menu.lists.find((l) => l.url === pathname.split("?")[0]);
    if (selected) {
      breadcrumbTitle = menu.title;
      breadcrumbPage = selected.page;
    }
  });

  return (
    <header className="flex h-16 border-b w-full sticky top-0 bg-background">
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="hidden md:block">
              <BreadcrumbLink>{breadcrumbTitle}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="hidden md:block" />
            <BreadcrumbItem>
              <BreadcrumbPage>{breadcrumbPage}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
  );
}
