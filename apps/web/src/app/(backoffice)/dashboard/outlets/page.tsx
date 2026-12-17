import Link from "next/link";

const outlets = [
  {
    name: "Bandra West",
    city: "Mumbai",
    status: "Active",
    href: "/dashboard/outlets/bandra-west",
  },
  {
    name: "Andheri East",
    city: "Mumbai",
    status: "Active",
    href: "/dashboard/outlets/andheri-east",
  },
] as const;

export default function OutletsPage() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-bn-navy">Outlets</h1>
          <p className="mt-2 text-sm text-bn-mute">
            Each outlet belongs to Spice House and keeps its own operations later.
          </p>
        </div>
        <Link
          href="/dashboard/outlets/new"
          className="inline-flex h-10 items-center rounded-md bg-bn-orange px-4 text-sm font-semibold text-white hover:bg-bn-orange-deep"
        >
          Add outlet
        </Link>
      </div>
      <div className="mt-8 overflow-hidden rounded-xl border border-bn-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-bn-line bg-bn-paper text-bn-mute">
            <tr>
              <th className="px-4 py-3 font-medium">Outlet</th>
              <th className="px-4 py-3 font-medium">City</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium"> </th>
            </tr>
          </thead>
          <tbody>
            {outlets.map((outlet) => (
              <tr key={outlet.name} className="border-b border-bn-line last:border-0">
                <td className="px-4 py-3 font-medium text-bn-navy">{outlet.name}</td>
                <td className="px-4 py-3 text-bn-mute">{outlet.city}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                    {outlet.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={outlet.href} className="font-medium text-bn-orange hover:underline">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
