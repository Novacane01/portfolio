"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePortfolio } from "@/components/portfolio-provider";

interface CopyEmailButtonProps {
  email: string;
  variant?: "primary" | "secondary";
}

export function CopyEmailButton({ email, variant = "primary" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { announce } = usePortfolio();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    announce(`Copied ${email} to clipboard.`);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const styles =
    variant === "primary"
      ? "bg-[var(--color-accent-solid)] text-[var(--color-accent-ink)] hover-accent-solid border border-transparent font-medium"
      : "bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] border border-[var(--color-border-subtle)] hover-surface font-medium";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`pressable inline-flex min-h-11 items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm ${styles}`}
    >
      <span className="relative flex h-4 w-4 items-center justify-center" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.72, filter: "blur(3px)" }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, filter: "blur(0px)" }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.72, filter: "blur(3px)" }
              }
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center justify-center"
            >
              <Check className="h-4 w-4" strokeWidth={2} />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.72, filter: "blur(3px)" }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, filter: "blur(0px)" }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.72, filter: "blur(3px)" }
              }
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center justify-center"
            >
              <Copy className="h-4 w-4" strokeWidth={1.75} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span>{copied ? "Email copied" : `Copy ${email}`}</span>
    </button>
  );
}
