"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Badge, Button, Card, EmptyState, PageHeader } from "@/components/ui";

export default function FreelancerSavedPage() {
  const projects = useCygenixStore((s) => s.projects);
  const savedIds = useCygenixStore((s) => s.savedProjectIds);
  const toggleSaveProject = useCygenixStore((s) => s.toggleSaveProject);

  const saved = projects.filter((p) => savedIds.includes(p.id));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Bookmarks"
        title="Saved Projects"
        description="Opportunities you bookmarked for review and proposal submission."
      />

      {saved.length === 0 ? (
        <EmptyState
          title="No saved projects"
          description="Bookmark any opportunity from Explore to track it here."
          action={<Link href="/freelancer/explore"><Button>Explore Opportunities</Button></Link>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {saved.map((p) => (
            <Card key={p.id} className="p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <Badge tone="primary">{p.category}</Badge>
                <button
                  type="button"
                  onClick={() => {
                    toggleSaveProject(p.id);
                    toast.info("Removed from saved projects.");
                  }}
                  className="text-primary hover:underline text-[12px] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Bookmark className="w-3.5 h-3.5 fill-primary" /> Remove
                </button>
              </div>
              <h2 className="cy-headline-sm text-deep-espresso">{p.title}</h2>
              <p className="text-[12px] text-muted-brown">{p.description}</p>
              <div className="flex items-center justify-between pt-3 border-t border-border-beige">
                <span className="font-metric text-[18px] font-semibold tabular-nums">{p.budgetCredits} Cr</span>
                <Link href="/freelancer/explore">
                  <Button size="sm">Apply Now <ArrowRight className="w-3.5 h-3.5" /></Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
