"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

import { Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function OnboardingForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    router.push("/dashboard/overview");
  }

  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-bn-navy">Business</h2>
        <Field id="businessName" label="Business name">
          <Input id="businessName" name="businessName" defaultValue="Spice House" required />
        </Field>
        <Field
          id="legalName"
          label="Legal name"
          hint="Used later on invoices. GST details come in a later stage."
        >
          <Input id="legalName" name="legalName" defaultValue="Spice House Foods Pvt Ltd" />
        </Field>
      </section>
      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-bn-navy">First outlet</h2>
        <Field id="outletName" label="Outlet name">
          <Input id="outletName" name="outletName" defaultValue="Bandra West" required />
        </Field>
        <Field id="city" label="City">
          <Input id="city" name="city" defaultValue="Mumbai" required />
        </Field>
        <Field id="timezone" label="Time zone">
          <Input id="timezone" name="timezone" defaultValue="Asia/Kolkata" required />
        </Field>
      </section>
      <Button className="w-full" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Create business and continue"}
      </Button>
    </form>
  );
}
