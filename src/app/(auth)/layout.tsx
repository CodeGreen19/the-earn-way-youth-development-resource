import { ThemeProvider } from "@/components/theme-provider";
import AuthLayout from "@/features/auth/layout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authentication",
  description: "The Earn Way Youth Development Resource",
};

export default function layout(props: LayoutProps<"/">) {
  return (
    <ThemeProvider
      attribute="class"
      disableTransitionOnChange
      enableSystem
      forcedTheme="dark"
    >
      <AuthLayout {...props} />
    </ThemeProvider>
  );
}
