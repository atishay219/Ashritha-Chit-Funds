import React from "react";
import { Info } from "lucide-react";

interface DisclaimerBannerProps {
  title: string;
  body: string;
  tone?: "neutral" | "draft";
}

export function DisclaimerBanner({
  title,
  body,
  tone = "neutral",
}: DisclaimerBannerProps) {
  const borderClass =
    tone === "draft"
      ? "border-[var(--color-brass)] bg-[var(--color-paper-alt)]"
      : "border-[var(--color-border-strong)] bg-white";

  return (
    <aside
      aria-label={title}
      className={`rounded-sm border ${borderClass} p-5 text-sm leading-relaxed text-[var(--color-ink)]`}
    >
      <div className="flex items-start gap-3">
        <Info
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-teal)]"
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold text-[var(--color-navy)]">{title}</p>
          <p className="mt-1 text-[var(--color-ink-muted)]">{body}</p>
        </div>
      </div>
    </aside>
  );
}
