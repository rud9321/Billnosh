"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

import { Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function OutletForm({
  submitLabel,
  defaults,
}: {
  submitLabel: string;
  defaults?: {
    name: string;
    city: string;
    address: string;
    phone: string;
  };
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    router.push("/dashboard/outlets");
  }

  return (
    <form className="max-w-xl space-y-4" onSubmit={onSubmit}>
      <Field id="name" label="Outlet name">
        <Input id="name" name="name" defaultValue={defaults?.name ?? ""} required />
      </Field>
      <Field id="city" label="City">
        <Input id="city" name="city" defaultValue={defaults?.city ?? ""} required />
      </Field>
      <Field id="address" label="Address">
        <Input id="address" name="address" defaultValue={defaults?.address ?? ""} />
      </Field>
      <Field id="phone" label="Phone">
        <Input id="phone" name="phone" defaultValue={defaults?.phone ?? ""} />
      </Field>
      <Field id="timezone" label="Time zone">
        <Input id="timezone" name="timezone" defaultValue="Asia/Kolkata" required />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
