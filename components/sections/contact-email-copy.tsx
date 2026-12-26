"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

interface ContactEmailCopyProps {
  email: string;
}

export function ContactEmailCopy({ email }: ContactEmailCopyProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  return (
    <button
      type="button"
      onClick={copyEmail}
      aria-label={copyState === "copied" ? "Email copied to clipboard" : `Copy ${email} to clipboard`}
      title={copyState === "error" ? "Copy failed. Try again." : "Copy email address"}
      className="button-hover inline-flex min-h-11 cursor-pointer items-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-low px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <Mail className="h-4 w-4 shrink-0 text-on-surface-variant" aria-hidden="true" />
      <span className="font-mono">{email}</span>
      {copyState === "copied" ? (
        <Check className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 shrink-0 text-on-surface-variant" aria-hidden="true" />
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {copyState === "copied" ? "Email address copied." : copyState === "error" ? "Could not copy the email address." : ""}
      </span>
    </button>
  );
}
