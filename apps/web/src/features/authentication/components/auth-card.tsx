import type { ReactNode } from "react";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";

export function AuthCard({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-bn-line bg-white p-8 shadow-sm">
      <Link href="/" aria-label="Billnosh home">
        <Logo className="h-8" />
      </Link>
      <h1 className="mt-6 font-display text-2xl font-bold text-bn-navy">{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-bn-mute">{description}</p>
      <div className="mt-8">{children}</div>
      {footer ? <div className="mt-6 text-center text-sm text-bn-mute">{footer}</div> : null}
    </div>
  );
}
