import * as React from "react";
import { Inbox, Loader2, Lock, WifiOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PanelProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  role?: "status" | "alert";
  className?: string;
}

function Panel({ icon, title, description, action, role, className }: PanelProps) {
  return (
    <div
      role={role}
      className={cn(
        "flex flex-col items-center gap-3 rounded-panel border border-border p-8 text-center",
        className,
      )}
    >
      <div className="text-muted-foreground">{icon}</div>
      <h2 className="text-lg font-semibold">{title}</h2>
      {description ? <p className="max-w-md text-muted-foreground">{description}</p> : null}
      {action}
    </div>
  );
}

const iconClass = "size-8";

/** Loading: announced politely; never the only indication of progress state. */
export function LoadingState({ label = "Loading" }: { label?: string }) {
  return (
    <Panel
      role="status"
      icon={<Loader2 className={cn(iconClass, "animate-spin")} aria-hidden="true" />}
      title={label}
    />
  );
}

/** Empty: nothing exists yet. Pass the next useful action, if permitted. */
export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <Panel
      icon={<Inbox className={iconClass} aria-hidden="true" />}
      title={title}
      description={description}
      action={action}
    />
  );
}

/** Network or server failure with a recovery action. Never shows raw errors. */
export function ErrorState({
  title = "Something went wrong",
  description = "Check your connection and try again. Your work has not been lost.",
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <Panel
      role="alert"
      icon={<WifiOff className={iconClass} aria-hidden="true" />}
      title={title}
      description={description}
      action={onRetry ? <Button onClick={onRetry}>Try again</Button> : undefined}
    />
  );
}

/** Permission denied. The UI only explains; the API enforces access. */
export function AccessDeniedState({
  title = "You do not have access",
  description = "Ask an owner or manager to grant the permission you need.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Panel
      role="alert"
      icon={<Lock className={iconClass} aria-hidden="true" />}
      title={title}
      description={description}
    />
  );
}
