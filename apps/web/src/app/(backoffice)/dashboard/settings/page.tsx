import { BusinessSettingsForm } from "@/features/businesses/components/business-settings-form";

export default function BusinessSettingsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-bn-navy">Business settings</h1>
      <p className="mt-2 mb-8 text-sm text-bn-mute">
        Profile details for the current business. Tax setup comes later.
      </p>
      <BusinessSettingsForm />
    </div>
  );
}
