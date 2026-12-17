import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export default function PlatformLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-dvh bg-bn-paper text-bn-ink">
      <header className="border-b border-bn-line bg-bn-navy text-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-6">
          <Link href="/platform-admin/dashboard" aria-label="Billnosh platform admin">
            <Logo tone="dark" className="h-7" />
          </Link>
          <p className="text-sm text-white/70">Platform admin</p>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 md:px-6">{children}</main>
    </div>
  );
}
