"use client";

import React from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, Inbox } from "lucide-react";
import { cn, getInitials } from "@/lib/format";

export function BrandLogo({
  subtitle,
  href = "/",
  compact = false,
}: {
  subtitle?: string;
  href?: string;
  compact?: boolean;
}) {
  return (
    <Link href={href} className="inline-flex items-center gap-3 shrink-0 group">
      <span
        className={cn(
          "rounded-[10px] bg-primary text-on-primary flex items-center justify-center font-headline font-semibold transition-colors group-hover:bg-primary-hover",
          compact ? "w-8 h-8 text-lg" : "w-9 h-9 text-xl"
        )}
      >
        C
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-headline text-[22px] font-semibold text-deep-espresso">
          CyGenix
        </span>
        {subtitle && (
          <span className="text-[11px] font-medium text-muted-brown mt-0.5">
            {subtitle}
          </span>
        )}
      </span>
    </Link>
  );
}

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "soft";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const variants: Record<ButtonVariant, string> = {
    primary: "bg-primary hover:bg-primary-hover text-on-primary border border-transparent",
    secondary: "bg-warm-ivory hover:bg-soft-beige text-deep-espresso border border-border-beige hover:border-antique-bronze",
    outline: "bg-card-surface hover:bg-warm-ivory text-deep-espresso border border-border-beige hover:border-primary",
    ghost: "bg-transparent hover:bg-soft-beige/70 text-deep-espresso border border-transparent",
    danger: "bg-error-container hover:bg-error hover:text-on-error text-on-error-container border border-error/20",
    soft: "bg-soft-beige hover:bg-surface-container-high text-deep-espresso border border-border-beige",
  };
  const sizes: Record<ButtonSize, string> = {
    sm: "px-3 py-1.5 text-[12px] rounded-[8px] gap-1.5",
    md: "px-4 py-2 text-[13px] rounded-[10px] gap-2",
    lg: "px-6 py-2.5 text-[14px] rounded-[10px] gap-2",
  };
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}

export function Card({
  className,
  children,
  accent,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { accent?: boolean }) {
  return (
    <div
      className={cn(
        "bg-card-surface rounded-[12px] border shadow-[0_1px_3px_rgba(56,37,27,0.04)]",
        accent ? "border-antique-bronze" : "border-border-beige",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

type BadgeTone = "neutral" | "primary" | "success" | "warning" | "error" | "dark";

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const tones: Record<BadgeTone, string> = {
    neutral: "bg-soft-beige text-deep-espresso",
    primary: "bg-primary-container text-on-primary-container",
    success: "bg-success-container text-on-success-container",
    warning: "bg-warning-container text-on-warning-container",
    error: "bg-error-container text-on-error-container",
    dark: "bg-deep-espresso text-warm-ivory",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const s = status.toLowerCase();
  const label = status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  if (["verified", "active", "completed", "approved", "settled", "published", "accepted", "resolved", "credited", "paid"].includes(s)) {
    return <Badge tone="success">{label}</Badge>;
  }
  if (["pending", "in_review", "shortlisted", "in_progress", "manual_review", "reserved", "limited", "scheduled", "open"].includes(s)) {
    return <Badge tone="warning">{label}</Badge>;
  }
  if (["suspended", "rejected", "cancelled", "disputed", "failed", "revision_requested", "unverified", "high"].includes(s)) {
    return <Badge tone="error">{label}</Badge>;
  }
  if (["instant", "featured"].includes(s)) {
    return <Badge tone="primary">{label}</Badge>;
  }
  return <Badge tone="neutral">{label}</Badge>;
}

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "w-full rounded-[10px] border border-border-beige bg-warm-ivory px-3.5 py-2.5 text-[13px] text-deep-espresso placeholder:text-muted-brown transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "w-full rounded-[10px] border border-border-beige bg-warm-ivory px-3.5 py-2.5 text-[13px] text-deep-espresso placeholder:text-muted-brown transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "w-full rounded-[10px] border border-border-beige bg-warm-ivory px-3.5 py-2.5 text-[13px] text-deep-espresso transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
      className
    )}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";

export function Field({
  label,
  error,
  required,
  hint,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[12px] font-semibold text-deep-espresso">
        {label} {required && <span className="text-error">*</span>}
      </span>
      {children}
      {hint && !error && <span className="text-[11px] text-muted-brown">{hint}</span>}
      {error && <span className="text-[11px] font-medium text-error">{error}</span>}
    </label>
  );
}

export function StatCard({
  label,
  value,
  subtext,
  icon,
  trend,
  accent,
}: {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: React.ReactNode;
  trend?: string;
  accent?: boolean;
}) {
  return (
    <Card accent={accent} className="p-4 flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-deep-espresso flex items-center gap-1.5">
          {icon && <span className="text-primary">{icon}</span>}
          {label}
        </span>
      </div>
      <p className="font-metric text-[26px] leading-tight font-medium text-deep-espresso tabular-nums">
        {value}
      </p>
      {trend && (
        <span className="text-[11px] font-semibold text-success">{trend}</span>
      )}
      {subtext && !trend && (
        <span className="text-[11px] text-muted-brown">{subtext}</span>
      )}
    </Card>
  );
}

export function Avatar({
  src,
  name,
  size = "md",
  className,
}: {
  src?: string;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const sizes = {
    sm: "w-7 h-7 text-[10px]",
    md: "w-9 h-9 text-[12px]",
    lg: "w-11 h-11 text-[13px]",
    xl: "w-16 h-16 text-[20px]",
  };
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn(
          "rounded-full object-cover border border-border-beige shrink-0 bg-soft-beige",
          sizes[size],
          className
        )}
      />
    );
  }
  return (
    <span
      className={cn(
        "rounded-full bg-soft-beige border border-border-beige text-deep-espresso font-semibold inline-flex items-center justify-center shrink-0",
        sizes[size],
        className
      )}
    >
      {getInitials(name)}
    </span>
  );
}

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("h-2 w-full rounded-full bg-soft-beige overflow-hidden", className)}>
      <div
        className="h-full rounded-full bg-primary transition-all duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export function Tabs<T extends string>({
  items,
  value,
  onChange,
  className,
}: {
  items: Array<{ value: T; label: string; count?: number }>;
  value: T;
  onChange: (val: T) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-1.5 overflow-x-auto pb-1",
        className
      )}
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            className={cn(
              "px-3.5 py-1.5 rounded-[8px] text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer",
              active
                ? "bg-primary text-on-primary"
                : "bg-warm-ivory border border-border-beige text-deep-espresso hover:border-antique-bronze"
            )}
          >
            {item.label}
            {typeof item.count === "number" ? ` (${item.count})` : ""}
          </button>
        );
      })}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = "max-w-lg",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-espresso/45 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className={cn(
          "w-full bg-card-surface border border-border-beige rounded-[14px] shadow-[0_16px_40px_rgba(56,37,27,0.18)] my-auto max-h-[90vh] flex flex-col overflow-hidden",
          maxWidth
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-border-beige bg-soft-beige/40">
          <div>
            <h2 className="font-headline text-[24px] font-semibold text-deep-espresso leading-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[12px] text-muted-brown mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-[8px] border border-border-beige bg-card-surface flex items-center justify-center text-muted-brown hover:text-deep-espresso hover:border-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <Card className="p-10 flex flex-col items-center justify-center text-center gap-3">
      <span className="w-12 h-12 rounded-full bg-soft-beige text-primary flex items-center justify-center">
        {icon ?? <Inbox className="w-5 h-5" />}
      </span>
      <h3 className="font-headline text-[22px] font-semibold text-deep-espresso">
        {title}
      </h3>
      <p className="text-[13px] text-muted-brown max-w-sm">{description}</p>
      {action && <div className="pt-1">{action}</div>}
    </Card>
  );
}

export function Pagination({
  page,
  pageCount,
  total,
  onPageChange,
}: {
  page: number;
  pageCount: number;
  total: number;
  onPageChange: (next: number) => void;
}) {
  if (pageCount <= 1) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-beige text-[12px] text-muted-brown">
      <span className="tabular-nums">
        Page {page + 1} of {pageCount} · {total} records
      </span>
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={page === 0}
          onClick={() => onPageChange(Math.max(0, page - 1))}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          Prev
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={page + 1 >= pageCount}
          onClick={() => onPageChange(Math.min(pageCount - 1, page + 1))}
        >
          Next
          <ChevronRight className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <section className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1 max-w-2xl">
        {eyebrow && (
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
            {eyebrow}
          </span>
        )}
        <h1 className="cy-headline-lg text-deep-espresso">{title}</h1>
        {description && (
          <p className="text-[14px] text-muted-brown leading-relaxed">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </section>
  );
}
