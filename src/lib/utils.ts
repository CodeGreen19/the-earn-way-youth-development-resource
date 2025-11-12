import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type NavItem = {
  title: string;
  url: string;
  isActive?: boolean;
};

type NavSection = {
  title: string;
  items?: NavItem[];
};

export type NavData = {
  navMain: NavSection[];
};

export type RoleTypes = "user" | "admin" | "moderator";
