import { LucideIcon, TextSelectIcon, Users } from "lucide-react";

type MenuType = {
  page: string;
  url: string;
  icon: LucideIcon;
};
type SideBarMenu = {
  title: string;
  lists: MenuType[];
};
export const menu: SideBarMenu[] = [
  {
    title: "Courses",
    lists: [
      {
        page: "Add Course",
        url: "/admin/courses/add-course",
        icon: Users,
      },
      {
        page: "Course Listings",
        url: "/admin/courses/course-listing",
        icon: TextSelectIcon,
      },
    ],
  },
];

export function selectedPageUrl(url: string, pathname: string) {
  const exectPathName = pathname.split("?")[0];
  const isMatched = url === exectPathName;
  return isMatched;
}
export function selectedPageBreadCrumb(pathname: string) {
  const exectPathName = pathname.split("?")[0];
  const selectedSidebarMenu: SideBarMenu | undefined = menu.find((item) =>
    item.lists.some((l) => l.url === exectPathName)
  );
  const arr = [selectedSidebarMenu?.title];
  return selectedSidebarMenu;
}
