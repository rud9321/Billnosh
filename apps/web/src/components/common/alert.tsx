import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";

import { cn } from "@/lib/utils";

const alertVariants = cva("flex gap-3 rounded-panel border p-4 text-sm", {
  variants: {
    tone: {
      info: "border-info bg-info-soft text-info",
      success: "border-success bg-success-soft text-success",
      warning: "border-warning bg-warning-soft text-warning",
      danger: "border-destructive bg-destructive-soft text-destructive",
    },
  },
  defaultVariants: { tone: "info" },
});

const icons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
} as const;

interface AlertProps extends VariantProps<typeof alertVariants> {
  title?: string;
  children?: React.ReactNode;
  className?: string;
}

/** Danger alerts interrupt screen readers (`alert`); others are polite (`status`). */
export function Alert({ tone = "info", title, children, className }: AlertProps) {
  const resolvedTone = tone ?? "info";
  const Icon = icons[resolvedTone];
  return (
    <div
      role={resolvedTone === "danger" ? "alert" : "status"}
      className={cn(alertVariants({ tone: resolvedTone }), className)}
    >
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div className="flex flex-col gap-1">
        {title ? <p className="font-semibold">{title}</p> : null}
        {children ? <div>{children}</div> : null}
      </div>
    </div>
  );
}
