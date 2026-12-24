import * as React from "react";

import { cn } from "@/lib/utils";

import { controlClasses } from "./input";

export function Textarea({ className, rows = 3, ...props }: React.ComponentProps<"textarea">) {
  return <textarea rows={rows} className={cn(controlClasses, className)} {...props} />;
}
