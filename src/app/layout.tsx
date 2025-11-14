import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import "./theming.css";
import { ThemeProvider } from "@/components/theme-provider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Landing page",
  description: "The earn way youth development resource",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} antialiased font-outfit `}>
        <ThemeProvider
          themes={[
            "light",
            "dark",
            "system",
            "blue",
            "dark-blue",
            "yellow",
            "dark-yellow",
            "purple",
            "dark-purple",
          ]}
          attribute="class"
          disableTransitionOnChange
          enableSystem
          defaultTheme="system"
        >
          {children}
          <Toaster closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
