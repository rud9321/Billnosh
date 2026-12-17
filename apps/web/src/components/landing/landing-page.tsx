import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";

const pillars = [
  {
    title: "One business. Many outlets.",
    body: "Owners manage every branch from a single account. Each outlet keeps its own floors, menus, staff, and reports.",
  },
  {
    title: "Orders that meet in one place.",
    body: "Dine-in, waiter-assisted, QR tables, takeaway, and delivery platforms share one order model—not separate silos.",
  },
  {
    title: "Kitchen tickets that stay honest.",
    body: "KOTs, stations, and live prep states keep the floor and kitchen working from the same source of truth.",
  },
] as const;

export function LandingPage() {
  return (
    <div className="min-h-dvh bg-bn-paper text-bn-ink">
      <section className="relative isolate min-h-dvh overflow-hidden text-white">
        <div className="bn-fade absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2400&q=80"
            alt="Dim restaurant dining room with set tables"
            fill
            priority
            sizes="100vw"
            className="bn-ken object-cover object-center"
          />
          <div className="absolute inset-0 bg-bn-navy-deep/45" />
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-bn-navy-deep/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-bn-navy-deep via-bn-navy-deep/70 to-transparent" />
        </div>

        <header className="absolute inset-x-0 top-0 z-20">
          <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between px-6 md:h-24 md:px-10">
            <Link href="/" aria-label="Billnosh home" className="transition opacity-95 hover:opacity-100">
              <Logo tone="dark" priority className="h-9 md:h-11" />
            </Link>
            <nav className="flex items-center gap-5 text-sm md:gap-7">
              <Link href="/login" className="font-medium text-white/85 transition hover:text-white">
                Sign in
              </Link>
              <Link
                href="/register"
                className="bg-bn-orange px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white transition hover:bg-bn-orange-deep"
              >
                Get started
              </Link>
            </nav>
          </div>
        </header>

        <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-6xl flex-col justify-end px-6 pb-16 pt-32 md:px-10 md:pb-24">
          <div className="max-w-3xl">
            <div className="bn-rise">
              <Logo
                tone="dark"
                priority
                className="h-14 w-auto max-w-[min(100%,22rem)] md:h-20 md:max-w-md"
              />
            </div>
            <h1 className="bn-rise bn-rise-delay-1 mt-8 max-w-2xl text-balance font-display text-[1.75rem] font-semibold leading-[1.12] tracking-tight text-white md:mt-9 md:text-[2.5rem]">
              Run every restaurant branch from floor to kitchen.
            </h1>
            <p className="bn-rise bn-rise-delay-2 mt-4 max-w-md text-[15px] leading-relaxed text-white/78 md:text-lg">
              Multi-outlet POS and operations for menus, tables, orders, billing, KOTs, and staff.
            </p>
            <div className="bn-rise bn-rise-delay-3 mt-9">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 bg-bn-orange px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-bn-orange-deep"
              >
                Start with your first outlet
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-bn-line">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight text-bn-navy md:text-5xl md:leading-[1.1]">
            Built for restaurants that grow beyond one address.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-bn-mute md:text-lg">
            Billnosh is multi-tenant by design. Your business owns the outlets; each outlet runs day-to-day operations
            independently—with permissions enforced on the server.
          </p>

          <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
            {pillars.map((item, index) => (
              <li key={item.title} className="border-t-2 border-bn-orange pt-6">
                <span className="font-display text-sm font-semibold text-bn-orange">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-bn-navy md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bn-mute md:text-base">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-bn-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-20 md:flex-row md:items-end md:justify-between md:px-8 md:py-24">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Open your first outlet today.
            </h2>
            <p className="mt-4 text-white/70">
              Create a business, invite your team, and start taking orders across dine-in, QR, and takeaway.
            </p>
          </div>
          <Link
            href="/register"
            className="inline-flex w-fit items-center gap-2 bg-bn-orange px-5 py-3 text-sm font-semibold text-white transition hover:bg-bn-orange-deep"
          >
            Get started
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <footer className="bg-bn-navy-deep px-5 py-8 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Logo tone="dark" className="h-8" />
          <p className="text-sm text-white/55">Restaurant management &amp; POS</p>
        </div>
      </footer>
    </div>
  );
}
