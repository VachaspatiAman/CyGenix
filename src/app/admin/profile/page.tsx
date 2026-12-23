"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Avatar, Badge, Button, Card, Field, Input, PageHeader } from "@/components/ui";

export default function AdminProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Security" title="Admin Profile & Security Settings" description="Demo Super Admin account controls (public Super Admin registration is disabled)." />
      <Card className="p-6 max-w-2xl flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <Avatar name="CyGenix Admin" size="xl" />
          <div>
            <h2 className="cy-headline-sm text-deep-espresso">CyGenix Admin</h2>
            <p className="text-[12px] text-muted-brown">admin@cygenix.demo</p>
            <Badge tone="dark" className="mt-1"><ShieldCheck className="w-3 h-3" /> SUPER_ADMIN</Badge>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Display Name"><Input defaultValue="CyGenix Admin" /></Field>
          <Field label="Email"><Input defaultValue="admin@cygenix.demo" readOnly /></Field>
        </div>
        <div className="flex justify-end">
          <Button onClick={() => toast.success("Admin security preferences saved (demo).")}>Save Security Preferences</Button>
        </div>
      </Card>
    </div>
  );
}
