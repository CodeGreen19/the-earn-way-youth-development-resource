import { SidebarProvider } from "@/components/ui/sidebar";
import AdminHeader from "./admin-header";
import { AdminSidebar } from "./admin-sidebar";

export default function AdminPanelLayout(props: LayoutProps<"/admin">) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="w-full">
        <AdminHeader />
        <div className="max-w-7xl m-auto p-4 md:p-10 ">{props.children}</div>
      </main>
    </SidebarProvider>
  );
}
