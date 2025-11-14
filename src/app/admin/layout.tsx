import AdminPanelLayout from "@/features/admin/layout";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Admin Panel",
  description: "The earn way youth development resource",
};

export default function layout(porps: LayoutProps<"/admin">) {
  return <AdminPanelLayout {...porps} />;
}
