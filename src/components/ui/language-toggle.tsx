"use client";

import React from "react";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  className?: string;
  variant?: "navbar" | "surface";
}

export function LanguageToggle({
  className,
  variant = "navbar",
}: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label={lang === "fr" ? "Choisir la langue" : "Choose language"}
      className={cn(
        "inline-flex items-center rounded-full p-0.5 text-[11px] font-semibold tracking-wider select-none",
        variant === "navbar"
          ? "bg-white/10 dark:bg-black/10 border border-white/15 dark:border-black/15"
          : "bg-muted/80 border border-border",
        className
      )}
    >
      {(["fr", "en"] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLang(code);
            }}
            aria-pressed={active}
            className={cn(
              "px-2 py-1 rounded-full transition-all duration-200 cursor-pointer uppercase leading-none",
              active
                ? variant === "navbar"
                  ? "bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white shadow-sm"
                  : "bg-foreground text-background shadow-sm"
                : variant === "navbar"
                ? "text-neutral-400 hover:text-white dark:text-neutral-600 dark:hover:text-black"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
