"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

import { Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RegisterForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    router.push("/onboarding");
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <Field id="name" label="Full name">
        <Input id="name" name="name" autoComplete="name" defaultValue="Asha Mehta" required />
      </Field>
      <Field id="email" label="Work email">
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue="asha@spicehouse.in"
          required
        />
      </Field>
      <Field
        id="password"
        label="Password"
        hint="At least 8 characters. Stored hashed on the server."
      >
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          defaultValue="password"
          required
        />
      </Field>
      <Button className="w-full" type="submit" disabled={pending}>
        {pending ? "Creating account…" : "Create account"}
      </Button>
    </form>
  );
}
