"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers, Users } from "lucide-react";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Badge, Card, PageHeader } from "@/components/ui";

export default function BusinessCategoriesPage() {
  const categories = useCygenixStore((s) => s.categories);
  const [selectedSlug, setSelectedSlug] = useState(categories[0]?.slug ?? "sales");
  const activeCat = categories.find((c) => c.slug === selectedSlug) ?? categories[0];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Solutions Catalogue"
        title="Explore Business Categories"
        description="Browse operational problem categories, ready-to-deploy templates, and verified contributors."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const active = cat.slug === selectedSlug;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedSlug(cat.slug)}
              className={`text-left p-5 rounded-[12px] border transition-colors cursor-pointer bg-card-surface ${
                active ? "border-primary shadow-[0_2px_10px_rgba(125,86,47,0.12)]" : "border-border-beige hover:border-antique-bronze"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h2 className="cy-headline-sm text-deep-espresso">{cat.name}</h2>
                <Badge tone={active ? "primary" : "neutral"}>{cat.subcategories.length} Tracks</Badge>
              </div>
              <p className="text-[13px] text-muted-brown leading-relaxed mb-4">
                {cat.description}
              </p>
              <div className="flex items-center gap-4 text-[11px] text-muted-brown border-t border-border-beige pt-3">
                <span className="inline-flex items-center gap-1"><Layers className="w-3.5 h-3.5 text-primary" />{cat.templateCount} Templates</span>
                <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5 text-primary" />{cat.contributorCount} Contributors</span>
              </div>
            </button>
          );
        })}
      </div>

      {activeCat && (
        <Card accent className="p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
                Subcategory Listing
              </span>
              <h2 className="cy-headline-md text-deep-espresso">
                {activeCat.name} — Problems &amp; Subcategories
              </h2>
            </div>
            <Link
              href="/business/templates"
              className="text-[12px] font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              View Solution Gallery <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {activeCat.subcategories.map((sub) => (
              <Link
                key={sub}
                href="/business/projects/new"
                className="p-4 rounded-[10px] bg-warm-ivory border border-border-beige hover:border-primary flex flex-col justify-between gap-3 transition-colors"
              >
                <span className="text-[13px] font-semibold text-deep-espresso">{sub}</span>
                <span className="text-[11px] font-semibold text-primary inline-flex items-center gap-1">
                  Start brief <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
