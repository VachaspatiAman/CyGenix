"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Button, Card, Input, PageHeader } from "@/components/ui";

export default function AdminCatalogPage() {
  const categories = useCygenixStore((s) => s.categories);
  const skills = useCygenixStore((s) => s.skills);
  const addCategory = useCygenixStore((s) => s.addCategory);
  const deleteCategory = useCygenixStore((s) => s.deleteCategory);
  const addSkill = useCygenixStore((s) => s.addSkill);
  const removeSkill = useCygenixStore((s) => s.removeSkill);

  const [newCat, setNewCat] = useState("");
  const [newSkill, setNewSkill] = useState("");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Taxonomy" title="Category & Skills Management" description="Curate solution categories and contributor skills available across CyGenix." />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-6 flex flex-col gap-4">
          <h2 className="cy-headline-sm text-deep-espresso">Categories ({categories.length})</h2>
          <div className="flex gap-2">
            <Input value={newCat} onChange={(e) => setNewCat(e.target.value)} placeholder="Add new category..." />
            <Button onClick={() => {
              if (!newCat.trim()) return;
              addCategory({ name: newCat.trim(), slug: newCat.trim().toLowerCase().replace(/\s+/g, "-"), description: "Custom platform category.", icon: "layers", subcategories: ["General"] });
              setNewCat("");
              toast.success("Category added.");
            }}><Plus className="w-4 h-4" /></Button>
          </div>
          <div className="divide-y divide-border-beige">
            {categories.map((c) => (
              <div key={c.id} className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[13px] font-semibold">{c.name}</p>
                  <p className="text-[11px] text-muted-brown">{c.subcategories.join(" · ")}</p>
                </div>
                <Button size="sm" variant="danger" onClick={() => { deleteCategory(c.id); toast.info("Category removed."); }}>Remove</Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 flex flex-col gap-4 h-fit">
          <h2 className="cy-headline-sm text-deep-espresso">Skills ({skills.length})</h2>
          <div className="flex gap-2">
            <Input value={newSkill} onChange={(e) => setNewSkill(e.target.value)} placeholder="Add new skill tag..." />
            <Button onClick={() => {
              if (!newSkill.trim()) return;
              addSkill(newSkill);
              setNewSkill("");
              toast.success("Skill added.");
            }}><Plus className="w-4 h-4" /></Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map((sk) => (
              <span key={sk} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-beige text-[12px] font-medium text-deep-espresso">
                {sk}
                <button type="button" onClick={() => removeSkill(sk)} className="text-muted-brown hover:text-error cursor-pointer" aria-label={`Remove ${sk}`}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
