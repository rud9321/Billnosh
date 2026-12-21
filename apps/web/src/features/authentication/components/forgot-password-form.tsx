"use client";

import { type FormEvent, useState } from "react";

import { Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-lg border border-bn-line bg-bn-paper px-4 py-5 text-sm text-bn-navy">
        If that email is registered, a reset link will be sent. Locally this will appear in Mailpit.
      </div>
    );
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
      <Button className="w-full" type="submit">
        Send reset link
      </Button>
    </form>
  );
}
