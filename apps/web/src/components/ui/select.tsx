import * as React from "react";

import { cn } from "@/lib/utils";

import { controlClasses } from "./input";

/**
 * Native select: fully keyboard and screen-reader accessible and uses the
 * platform picker on phones. Replace with a custom listbox only if an
 * approved flow needs search or rich options.
 */
export function Select({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <select className={cn(controlClasses, "pr-8", className)} {...props}>
      {children}
    </select>
  );
}
