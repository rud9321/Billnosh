"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

import { Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LoginForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    router.push("/dashboard/overview");
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <Field id="email" label="Work email">
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue="owner@spicehouse.in"
          required
        />
      </Field>
      <Field id="password" label="Password">
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          defaultValue="password"
          required
        />
      </Field>
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-bn-mute">
          <input type="checkbox" className="size-4 rounded border-bn-line" defaultChecked />
          Keep me signed in
        </label>
        <Link href="/forgot-password" className="font-medium text-bn-orange hover:underline">
          Forgot password?
        </Link>
      </div>
      <Button className="w-full" type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
