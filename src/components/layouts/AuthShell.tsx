"use client";

import React from "react";
import { BrandLogo } from "@/components/ui";

export function AuthShell({
  eyebrow,
  title,
  italicWord,
  description,
  noteTitle = "Protected Session",
  noteBody = "OTP verification & nodal escrow safeguards apply to all financial actions.",
  children,
}: {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description: string;
  noteTitle?: string;
  noteBody?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 archival-paper">
      <aside className="lg:col-span-5 bg-soft-beige border-b lg:border-b-0 lg:border-r border-border-beige p-8 lg:p-10 flex flex-col justify-between gap-8 archival-paper-beige">
        <BrandLogo href="/" />
        <div className="flex flex-col gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-brown">
            {eyebrow}
          </span>
          <h1 className="cy-display-lg text-deep-espresso">
            {title}{" "}
            {italicWord && <span className="italic font-normal">{italicWord}</span>}
          </h1>
          <p className="text-[15px] text-deep-espresso/90 leading-relaxed max-w-md">
            {description}
          </p>
        </div>
        <div className="p-4 rounded-[10px] bg-card-surface border border-border-beige flex flex-col gap-1">
          <span className="text-[11px] font-semibold text-primary">{noteTitle}</span>
          <p className="text-[13px] text-deep-espresso">{noteBody}</p>
        </div>
      </aside>

      <main className="lg:col-span-7 flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-lg">{children}</div>
      </main>
    </div>
  );
}
