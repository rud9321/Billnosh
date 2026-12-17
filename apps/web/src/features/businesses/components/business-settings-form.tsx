"use client";

import { type FormEvent, useState } from "react";

import { Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function BusinessSettingsForm() {
  const [saved, setSaved] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <form className="max-w-xl space-y-4" onSubmit={onSubmit}>
      <Field id="businessName" label="Business name">
        <Input id="businessName" name="businessName" defaultValue="Spice House" required />
      </Field>
      <Field id="legalName" label="Legal name">
        <Input id="legalName" name="legalName" defaultValue="Spice House Foods Pvt Ltd" />
      </Field>
      <Field id="email" label="Billing email">
        <Input id="email" name="email" type="email" defaultValue="accounts@spicehouse.in" />
      </Field>
      <Field id="phone" label="Phone">
        <Input id="phone" name="phone" defaultValue="+91 22 4000 1200" />
      </Field>
      <Button type="submit">Save business</Button>
      {saved ? (
        <p className="text-sm text-bn-mute">
          Wireframe only. Settings will save through the API after approval.
        </p>
      ) : null}
    </form>
  );
}
