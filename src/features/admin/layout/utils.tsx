import {
  LucideIcon,
  TextSelectIcon,
  ClipboardList,
  LayoutList,
  Settings,
} from "lucide-react";

type MenuType = {
  page: string;
  url: string;
  icon: LucideIcon;
};
type SideBarMenu = {
  title: string;
  lists: MenuType[];
  show: boolean;
};
export const menu: SideBarMenu[] = [
  {
    title: "Status",
    lists: [
      {
        page: "Overviews",
        url: "/admin/status/overviews",
        icon: LayoutList,
      },
    ],
    show: true,
  },
  {
    title: "Courses",
    lists: [
      {
        page: "Add Course",
        url: "/admin/courses/add-course",
        icon: ClipboardList,
      },
      {
        page: "Course Listings",
        url: "/admin/courses/course-listing",
        icon: TextSelectIcon,
      },
    ],
    show: true,
  },
  {
    title: "Controls",
    lists: [
      {
        page: "Settings",
        url: "/admin/controls/settings",
        icon: Settings,
      },
      {
        page: "Accounts",
        url: "/admin/controls/accounts",
        icon: Settings,
      },
      {
        page: "Preference",
        url: "/admin/controls/preference",
        icon: Settings,
      },
    ],
    show: false,
  },
];

export function selectedPageUrl(url: string, pathname: string) {
  const exectPathName = pathname.split("?")[0];
  const isMatched = url === exectPathName;
  return isMatched;
}
