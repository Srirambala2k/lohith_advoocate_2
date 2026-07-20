"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  iconClassName?: string;
}

export function ThemeToggle({ className, iconClassName }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- required to avoid an SSR/client hydration mismatch (next-themes' documented pattern)
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className={cn("h-5 w-16", className)} aria-hidden />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2", className)}>
      <span className="sr-only">Toggle dark mode</span>
      <Sun className={cn("size-4", iconClassName)} aria-hidden />
      <Switch
        checked={isDark}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        aria-label="Toggle theme"
      />
      <Moon className={cn("size-4", iconClassName)} aria-hidden />
    </label>
  );
}
