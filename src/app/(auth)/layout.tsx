import AuthLayout from "@/features/auth/layout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authentication",
  description: "The Earn Way Youth Development Resource",
};

export default function layout(props: LayoutProps<"/">) {
  return <AuthLayout {...props} />;
}
