import * as React from "react";

import { cn } from "@/lib/utils";

export const controlClasses =
  "block w-full min-h-11 rounded-control border border-input bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70 aria-[invalid=true]:border-destructive aria-[invalid=true]:border-2";

export function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return <input type={type} className={cn(controlClasses, className)} {...props} />;
}
