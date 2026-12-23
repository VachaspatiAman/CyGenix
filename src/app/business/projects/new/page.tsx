"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import {
  Button,
  Card,
  Field,
  Input,
  Modal,
  PageHeader,
  Select,
  Textarea,
} from "@/components/ui";
import { formatInr } from "@/lib/format";

const schema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  category: z.string().min(1),
  subcategory: z.string().min(1),
  type: z.enum(["instant", "project", "contract"]),
  budgetCredits: z.number().min(20, "Minimum budget is 20 credits."),
  timelineLabel: z.string().min(2),
  description: z.string().min(15, "Provide a clear brief (at least 15 characters)."),
  skillsInput: z.string().min(2, "List at least one skill."),
});

type FormValues = z.infer<typeof schema>;

export default function PostRequirementPage() {
  const router = useRouter();
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const categories = useCygenixStore((s) => s.categories);
  const createProject = useCygenixStore((s) => s.createProject);
  const settings = useCygenixStore((s) => s.settings);
  const [execModal, setExecModal] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      category: categories[0]?.name ?? "Finance",
      subcategory: categories[0]?.subcategories[0] ?? "GST Quote Automation",
      type: "project",
      budgetCredits: 120,
      timelineLabel: "14 Days",
      description: "",
      skillsInput: "React, Tally Prime, UI/UX",
    },
  });

  const budgetCredits = watch("budgetCredits") || 0;

  const submitWithStatus = (status: "open" | "draft") =>
    handleSubmit((values) => {
      const res = createProject({
        businessId: activeBiz.id,
        businessName: activeBiz.companyName,
        businessAvatar: activeBiz.avatar,
        businessVerified: activeBiz.verification === "verified",
        title: values.title,
        category: values.category,
        subcategory: values.subcategory,
        type: values.type,
        description: values.description,
        scope: [
          "Initial alignment & data sample check",
          "Working prototype review",
          "Production handover & QA validation",
        ],
        skills: values.skillsInput.split(",").map((s) => s.trim()).filter(Boolean),
        budgetCredits: values.budgetCredits,
        deadline: new Date(Date.now() + 14 * 86400000).toISOString(),
        timelineLabel: values.timelineLabel,
        city: activeBiz.city,
        status,
        image: "/images/tpl_b2b_portal.jpg",
      });
      if (res.ok) {
        toast.success(
          status === "open"
            ? `${res.message} Published to Contributor Feed.`
            : `${res.message} Saved as Draft.`
        );
        router.push("/business/projects");
      }
    })();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="06 · Post Requirement"
        title="Post a Business Requirement"
        description="Define your operational goal, credit budget, and timeline. Escrow is only reserved once you accept a proposal."
        actions={
          <Button variant="outline" onClick={() => setExecModal(true)}>
            Compare Execution Methods
          </Button>
        }
      />

      <Card className="p-6 sm:p-8">
        <form onSubmit={(e) => { e.preventDefault(); submitWithStatus("open"); }} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <Field label="Requirement Title" required error={errors.title?.message}>
              <Input {...register("title")} placeholder="e.g. Automate GST E-Way Bill Dispatch Sheet for 4 Hubs" />
            </Field>
          </div>

          <Field label="Category" required>
            <Select {...register("category")}>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </Select>
          </Field>

          <Field label="Subcategory / Track" required>
            <Input {...register("subcategory")} />
          </Field>

          <Field label="Engagement Type" required>
            <Select {...register("type")}>
              <option value="instant">Instant Earning (Fast Task)</option>
              <option value="project">Project Based (Milestone Escrow)</option>
              <option value="contract">Contract Based (Monthly Retainer)</option>
            </Select>
          </Field>

          <Field
            label="Estimated Budget (Credits)"
            required
            hint={`≈ ${formatInr(budgetCredits * settings.creditToInrRate)} (1 Cr = ₹${settings.creditToInrRate})`}
            error={errors.budgetCredits?.message}
          >
            <Input
              type="number"
              {...register("budgetCredits", { valueAsNumber: true })}
            />
          </Field>

          <Field label="Target Timeline" required>
            <Input {...register("timelineLabel")} placeholder="e.g. 14 Days" />
          </Field>

          <Field label="Skills Required (comma separated)" required error={errors.skillsInput?.message}>
            <Input {...register("skillsInput")} placeholder="Tally Prime, Python, SQL" />
          </Field>

          <div className="md:col-span-2">
            <Field label="Problem & Detailed Requirements" required error={errors.description?.message}>
              <Textarea
                rows={5}
                {...register("description")}
                placeholder="Describe current bottlenecks, inputs, expected deliverable format, and success metrics..."
              />
            </Field>
          </div>

          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border-beige">
            <span className="text-[12px] text-muted-brown">
              Available Wallet Balance: <strong className="text-deep-espresso tabular-nums">{activeBiz.availableCredits} Credits</strong>
            </span>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="outline" onClick={() => submitWithStatus("draft")}>
                Save as Draft
              </Button>
              <Button type="submit">Publish Requirement</Button>
            </div>
          </div>
        </form>
      </Card>

      <Modal
        open={execModal}
        onClose={() => setExecModal(false)}
        title="Select Execution Method"
        subtitle="Choose how you want your challenge solved."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-[10px] bg-warm-ivory border border-border-beige flex flex-col gap-2">
            <h3 className="font-headline text-[21px] font-semibold text-deep-espresso">Direct Connect</h3>
            <p className="text-[12px] text-muted-brown">
              Message a verified specialist directly for rapid scoping and instant tasks.
            </p>
            <Button size="sm" variant="outline" onClick={() => router.push("/business/instant-connect")}>
              Browse Contributors
            </Button>
          </div>
          <div className="p-4 rounded-[10px] bg-warm-ivory border border-antique-bronze flex flex-col gap-2">
            <h3 className="font-headline text-[21px] font-semibold text-deep-espresso">Post a Requirement</h3>
            <p className="text-[12px] text-muted-brown">
              Publish to the opportunities feed and compare proposals with escrow safety.
            </p>
            <Button size="sm" onClick={() => setExecModal(false)}>
              Continue Posting
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
