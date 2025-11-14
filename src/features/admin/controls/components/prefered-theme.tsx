"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { CheckCircle } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function PreferedTheme() {
  const { theme, setTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);

  const ThemeingArr = [
    { color: "bg-yellow-500", theme: "yellow" },
    { color: "bg-purple-500", theme: "purple" },
    { color: "bg-blue-500", theme: "blue" },
  ];

  useEffect(() => {
    setIsMounted(true);
  }, []);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <span>Dark Mode</span>
        {isMounted && theme ? (
          <Switch
            onCheckedChange={(v) => {
              if (v) {
                setTheme(`dark-${theme}`);
              } else {
                setTheme(theme.split("-")[1]);
              }
            }}
            checked={theme.startsWith("dark") ? true : false}
          />
        ) : (
          <Skeleton className="w-9 h-5 rounded-full" />
        )}
      </div>
      <div className="space-y-1">
        <h1>Colors</h1>
        <div className="grid gap-1 md:gap-3 grid-cols-3">
          {ThemeingArr.map((themeing) => (
            <div
              onClick={() => {
                if (isMounted && theme?.startsWith("dark")) {
                  setTheme(`dark-${themeing.theme}`);
                } else {
                  setTheme(themeing.theme);
                }
              }}
              key={themeing.color}
              className={cn(
                "h-20 rounded-sm flex items-center justify-center transition-all ",
                themeing.color
              )}
            >
              {isMounted && theme?.includes(themeing.theme) && (
                <span className="inline-block  p-1 rounded-full bg-green-700/30 text-white shadow">
                  <CheckCircle />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
