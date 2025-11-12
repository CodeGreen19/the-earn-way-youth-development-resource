import AdminPanelLayout from "@/features/admin/layout";

export default function layout(porps: LayoutProps<"/admin">) {
  return <AdminPanelLayout {...porps} />;
}
