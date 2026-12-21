import { OutletForm } from "@/features/outlets/components/outlet-form";

const samples: Record<string, { name: string; city: string; address: string; phone: string }> = {
  "bandra-west": {
    name: "Bandra West",
    city: "Mumbai",
    address: "Hill Road, Bandra West",
    phone: "+91 98765 43210",
  },
  "andheri-east": {
    name: "Andheri East",
    city: "Mumbai",
    address: "MIDC, Andheri East",
    phone: "+91 98765 43211",
  },
};

export default async function EditOutletPage({
  params,
}: {
  params: Promise<{ outletSlug: string }>;
}) {
  const { outletSlug } = await params;
  const outlet = samples[outletSlug] ?? samples["bandra-west"];

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-bn-navy">Edit outlet</h1>
      <p className="mt-2 mb-8 text-sm text-bn-mute">
        Changes apply only to this outlet of Spice House.
      </p>
      <OutletForm submitLabel="Save outlet" defaults={outlet} />
    </div>
  );
}
