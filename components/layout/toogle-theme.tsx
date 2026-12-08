"use client";
import { useTheme } from "next-themes";
import { Button } from "../ui/button";
import { Moon, Sun } from "lucide-react";

export const ToggleTheme = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      size="icon"
      variant="outline"
      className="w-10 h-10 rounded-lg shrink-0 bg-background"
      aria-label="Mavzuni almashtirish"
    >
      <Moon className="w-4 h-4 block dark:hidden" aria-hidden="true" />
      <Sun className="w-4 h-4 hidden dark:block" aria-hidden="true" />
      <span className="sr-only">Mavzuni almashtirish</span>
    </Button>
  );
};