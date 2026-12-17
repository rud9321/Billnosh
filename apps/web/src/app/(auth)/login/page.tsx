import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

export default function LoginPage() {
  return (
    <div className="rounded-xl border border-bn-line bg-white p-8 shadow-sm">
      <Logo className="h-8" />
      <h1 className="mt-6 font-display text-2xl font-bold text-bn-navy">Sign in</h1>
      <p className="mt-2 text-sm text-bn-mute">
        Authentication lands in Stage 1. This screen is a Stage 0 layout shell.
      </p>
      <div className="mt-8 space-y-3">
        <Button className="w-full" disabled>
          Continue
        </Button>
        <Button variant="outline" className="w-full" disabled>
          Create account
        </Button>
      </div>
      <p className="mt-6 text-center text-sm text-bn-mute">
        <Link href="/" className="text-bn-orange hover:underline">
          Back to home
        </Link>
      </p>
    </div>
  );
}
