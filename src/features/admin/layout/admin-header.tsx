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
import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import { Palette, Settings, User } from "lucide-react";
import Link from "next/link";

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
    <header className="flex h-16 items-center justify-between border-b w-full sticky top-0 z-20 bg-background">
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" />

        {breadcrumbPage && breadcrumbTitle && (
          <Fragment>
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
          </Fragment>
        )}
      </div>
      <div className="pr-4 hidden md:block">
        <Link href={"/admin/controls/accounts"}>
          <Button variant={"ghost"}>
            <User />
          </Button>
        </Link>
        <Link href={"/admin/controls/settings"}>
          <Button variant={"ghost"}>
            <Settings />
          </Button>
        </Link>
        <Link href={"/admin/controls/preference"}>
          <Button variant={"ghost"}>
            <Palette />
          </Button>
        </Link>
      </div>
    </header>
  );
}
