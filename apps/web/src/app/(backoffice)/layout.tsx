import Link from "next/link";
import { Building2, LayoutDashboard, Settings, Store } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { WireframeBanner } from "@/components/common/wireframe-banner";

const nav = [
  { href: "/dashboard/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/outlets", label: "Outlets", icon: Store },
  { href: "/dashboard/settings", label: "Business settings", icon: Settings },
] as const;

export default function BackofficeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-dvh bg-bn-paper text-bn-ink">
      <WireframeBanner />
      <div className="flex min-h-[calc(100dvh-2.25rem)]">
        <aside className="hidden w-64 shrink-0 border-r border-bn-line bg-bn-navy text-white md:flex md:flex-col">
          <div className="border-b border-white/10 px-5 py-5">
            <Link href="/dashboard/overview" aria-label="Billnosh dashboard">
              <Logo tone="dark" className="h-8" />
            </Link>
          </div>
          <div className="border-b border-white/10 px-5 py-4">
            <p className="text-[11px] uppercase tracking-wide text-white/50">Business</p>
            <p className="mt-1 flex items-center gap-2 text-sm font-semibold">
              <Building2 className="size-4 text-bn-orange" aria-hidden="true" />
              Spice House
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-wide text-white/50">Outlet</p>
            <p className="mt-1 text-sm text-white/85">Bandra West</p>
          </div>
          <nav className="flex flex-1 flex-col gap-1 p-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <item.icon className="size-4" aria-hidden="true" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-white/10 p-4">
            <Link href="/login" className="text-sm text-white/70 hover:text-white">
              Sign out
            </Link>
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-14 items-center justify-between border-b border-bn-line bg-white px-4 md:hidden">
            <Logo className="h-7" />
            <Link href="/login" className="text-sm text-bn-mute">
              Sign out
            </Link>
          </header>
          <nav className="flex gap-2 overflow-x-auto border-b border-bn-line bg-white px-4 py-2 md:hidden">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full border border-bn-line px-3 py-1 text-xs font-medium text-bn-navy"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 md:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
