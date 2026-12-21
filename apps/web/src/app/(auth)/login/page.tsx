import Link from "next/link";

import { AuthCard } from "@/features/authentication/components/auth-card";
import { LoginForm } from "@/features/authentication/components/login-form";

export default function LoginPage() {
  return (
    <AuthCard
      title="Sign in"
      description="Access your restaurants, outlets, and staff from one Billnosh account."
      footer={
        <>
          New to Billnosh?{" "}
          <Link href="/register" className="font-medium text-bn-orange hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthCard>
  );
}
