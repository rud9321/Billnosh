import Link from "next/link";

import { AuthCard } from "@/features/authentication/components/auth-card";
import { RegisterForm } from "@/features/authentication/components/register-form";

export default function RegisterPage() {
  return (
    <AuthCard
      title="Create your account"
      description="Start with one business. You can add more outlets after setup."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-bn-orange hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthCard>
  );
}
