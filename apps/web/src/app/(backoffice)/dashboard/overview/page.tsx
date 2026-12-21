import Link from "next/link";

const cards = [
  { label: "Outlets", value: "2", hint: "Bandra West, Andheri East" },
  { label: "Team", value: "1", hint: "Owner only until Stage 2" },
  { label: "Today’s sales", value: "—", hint: "Available after POS" },
] as const;

export default function DashboardOverviewPage() {
  return (
    <div>
      <p className="text-sm text-bn-mute">Spice House</p>
      <h1 className="mt-1 font-display text-3xl font-bold text-bn-navy">Good evening, Asha</h1>
      <p className="mt-2 max-w-2xl text-sm text-bn-mute">
        Stage 1 dashboard for the business owner. Menu, POS, and kitchen modules stay locked until
        later stages.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="rounded-xl border border-bn-line bg-white p-5">
            <p className="text-sm text-bn-mute">{card.label}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-bn-navy">{card.value}</p>
            <p className="mt-2 text-xs text-bn-mute">{card.hint}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/dashboard/outlets"
          className="inline-flex h-10 items-center rounded-md bg-bn-orange px-4 text-sm font-semibold text-white hover:bg-bn-orange-deep"
        >
          Manage outlets
        </Link>
        <Link
          href="/dashboard/settings"
          className="inline-flex h-10 items-center rounded-md border border-bn-line px-4 text-sm font-semibold text-bn-ink hover:bg-white"
        >
          Business settings
        </Link>
      </div>
    </div>
  );
}
