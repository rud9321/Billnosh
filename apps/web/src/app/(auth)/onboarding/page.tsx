import { AuthCard } from "@/features/authentication/components/auth-card";
import { OnboardingForm } from "@/features/businesses/components/onboarding-form";

export default function OnboardingPage() {
  return (
    <AuthCard
      title="Set up your business"
      description="A business is the tenant. Add the first outlet now; more branches can be added later."
    >
      <OnboardingForm />
    </AuthCard>
  );
}
