"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, BadgeCheck, Bookmark, MessageSquare, Star } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Avatar, Badge, Button, Card, Input, PageHeader, Select } from "@/components/ui";

export default function InstantConnectPage() {
  const router = useRouter();
  const freelancers = useCygenixStore((s) => s.freelancers);
  const shortlisted = useCygenixStore((s) => s.shortlistedFreelancerIds);
  const toggleShortlist = useCygenixStore((s) => s.toggleShortlistFreelancer);
  const startConversation = useCygenixStore((s) => s.startConversation);
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());

  const [query, setQuery] = useState("");
  const [skillFilter, setSkillFilter] = useState("All");
  const [onlyShortlisted, setOnlyShortlisted] = useState(false);

  const allSkills = ["All", ...Array.from(new Set(freelancers.flatMap((f) => f.skills))).slice(0, 12)];
  const list = freelancers.filter((f) => {
    const matchesQ =
      !query.trim() ||
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.title.toLowerCase().includes(query.toLowerCase()) ||
      f.city.toLowerCase().includes(query.toLowerCase());
    const matchesSkill = skillFilter === "All" || f.skills.includes(skillFilter);
    const matchesSaved = !onlyShortlisted || shortlisted.includes(f.id);
    return matchesQ && matchesSkill && matchesSaved;
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Instant Connect — Verified Contributors"
        title="Instant Connect"
        description="Browse 30+ verified specialists, shortlist top matches, and initiate direct conversations."
      />

      <Card className="p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-muted-brown absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, skill, or Indian city..."
            className="pl-9"
          />
        </div>
        <Select
          value={skillFilter}
          onChange={(e) => setSkillFilter(e.target.value)}
          className="w-48"
        >
          {allSkills.map((sk) => (
            <option key={sk} value={sk}>{sk}</option>
          ))}
        </Select>
        <Button
          variant={onlyShortlisted ? "primary" : "outline"}
          onClick={() => setOnlyShortlisted((v) => !v)}
        >
          <Bookmark className="w-4 h-4" />
          Shortlisted ({shortlisted.length})
        </Button>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((fl) => {
          const isSaved = shortlisted.includes(fl.id);
          return (
            <Card key={fl.id} className="p-5 flex flex-col gap-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar src={fl.avatar} name={fl.name} size="lg" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/business/freelancers/${fl.id}`}
                        className="text-[14px] font-semibold text-deep-espresso hover:text-primary truncate"
                      >
                        {fl.name}
                      </Link>
                      {fl.verification === "verified" && (
                        <BadgeCheck className="w-4 h-4 text-primary shrink-0" />
                      )}
                    </div>
                    <p className="text-[12px] text-muted-brown truncate">{fl.title}</p>
                    <p className="text-[11px] text-muted-brown">{fl.city} · {fl.hourlyRateCredits} Cr/hr</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    toggleShortlist(fl.id);
                    toast.success(isSaved ? `Removed ${fl.name} from shortlist.` : `Shortlisted ${fl.name}.`);
                  }}
                  aria-label="Shortlist contributor"
                  className={`p-1.5 rounded-[8px] border cursor-pointer ${
                    isSaved ? "bg-primary text-on-primary border-primary" : "bg-warm-ivory border-border-beige text-muted-brown"
                  }`}
                >
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between text-[12px]">
                <span className="inline-flex items-center gap-1 text-deep-espresso font-medium">
                  <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                  {fl.rating} ({fl.reviewCount} reviews)
                </span>
                <Badge tone="success">{fl.completedJobs} jobs done</Badge>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {fl.skills.slice(0, 4).map((sk) => (
                  <span key={sk} className="px-2 py-0.5 rounded-[6px] bg-soft-beige text-[10px] font-medium text-deep-espresso">
                    {sk}
                  </span>
                ))}
              </div>

              <div className="flex gap-2 mt-auto pt-2 border-t border-border-beige">
                <Link href={`/business/freelancers/${fl.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    View Profile
                  </Button>
                </Link>
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => {
                    startConversation(
                      activeBiz.id,
                      fl.id,
                      `Instant Connect · ${fl.title}`,
                      `Hi ${fl.name}, we would like to discuss an operational project.`
                    );
                    toast.success(`Opened chat with ${fl.name}.`);
                    router.push("/business/messages");
                  }}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Connect
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
