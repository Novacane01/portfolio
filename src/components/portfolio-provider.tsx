"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import type { Skill } from "@/types/portfolio";

type Theme = "dark" | "light";

interface PortfolioContextValue {
  theme: Theme;
  toggleTheme: () => void;
  activeSkills: Skill[];
  toggleSkill: (skill: Skill) => void;
  clearSkills: () => void;
  commandOpen: boolean;
  openCommand: () => void;
  closeCommand: () => void;
  announce: (message: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const THEME_STORAGE_KEY = "wm-portfolio-theme";
const THEME_COLORS: Record<Theme, string> = {
  dark: "#14110f",
  light: "#f8f5f1",
};

function syncThemeColorMeta(theme: Theme) {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.content = THEME_COLORS[theme];
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeSkills, setActiveSkills] = useState<Skill[]>([]);
  const [commandOpen, setCommandOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "light" || current === "dark") {
      setTheme(current);
      syncThemeColorMeta(current);
    }
  }, []);

  const announce = useCallback((message: string) => {
    setAnnouncement("");
    requestAnimationFrame(() => {
      setAnnouncement(message);
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      const root = document.documentElement;
      // Suppress color transitions for one frame so surfaces swap cleanly without smearing
      root.classList.add("theme-switching");
      root.setAttribute("data-theme", next);
      void root.offsetHeight;
      syncThemeColorMeta(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors in private browsing
      }
      requestAnimationFrame(() => {
        root.classList.remove("theme-switching");
      });
      announce(`Switched to ${next} theme.`);
      return next;
    });
  }, [announce]);

  const toggleSkill = useCallback(
    (skill: Skill) => {
      setActiveSkills((prev) => {
        const exists = prev.includes(skill);
        const next = exists ? prev.filter((item) => item !== skill) : [...prev, skill];
        if (next.length === 0) {
          announce("Skill spotlight cleared.");
        } else {
          announce(`Spotlight active for ${next.join(", ")}.`);
        }
        return next;
      });
    },
    [announce]
  );

  const clearSkills = useCallback(() => {
    setActiveSkills([]);
    announce("Skill spotlight cleared.");
  }, [announce]);

  const openCommand = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      lastFocusedRef.current = document.activeElement;
    }
    setCommandOpen(true);
  }, []);

  const closeCommand = useCallback(() => {
    setCommandOpen(false);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (commandOpen) {
          closeCommand();
        } else {
          openCommand();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, openCommand, closeCommand]);

  return (
    <MotionConfig reducedMotion="user">
      <PortfolioContext.Provider
        value={{
          theme,
          toggleTheme,
          activeSkills,
          toggleSkill,
          clearSkills,
          commandOpen,
          openCommand,
          closeCommand,
          announce,
        }}
      >
        {children}
        {/* Pre-mounted polite live region for Skill Spotlight and Copy Email feedback */}
        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {announcement}
        </div>
      </PortfolioContext.Provider>
    </MotionConfig>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return ctx;
}
