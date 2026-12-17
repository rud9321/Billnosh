import { OutletForm } from "@/features/outlets/components/outlet-form";

export default function NewOutletPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-bn-navy">Add outlet</h1>
      <p className="mt-2 mb-8 text-sm text-bn-mute">
        New outlets stay inside the current business. They do not create a second tenant.
      </p>
      <OutletForm submitLabel="Create outlet" />
    </div>
  );
}
