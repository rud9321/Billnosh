import Link from "next/link";

import { AuthCard } from "@/features/authentication/components/auth-card";
import { ForgotPasswordForm } from "@/features/authentication/components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Reset password"
      description="Enter the email on your account. We will send a reset link if it matches."
      footer={
        <Link href="/login" className="font-medium text-bn-orange hover:underline">
          Back to sign in
        </Link>
      }
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
