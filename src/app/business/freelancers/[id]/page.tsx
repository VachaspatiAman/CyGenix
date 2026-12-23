"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Star, MessageSquare, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Avatar, Badge, Button, Card, ProgressBar } from "@/components/ui";

export default function BusinessFreelancerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const freelancers = useCygenixStore((s) => s.freelancers);
  const reviews = useCygenixStore((s) => s.reviews);
  const startConversation = useCygenixStore((s) => s.startConversation);
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());

  const fl = freelancers.find((f) => f.id === id) ?? freelancers[0];
  const flReviews = reviews.filter((r) => r.freelancerId === fl.id);

  return (
    <div className="flex flex-col gap-6">
      <Link href="/business/instant-connect" className="text-[12px] font-semibold text-primary inline-flex items-center gap-1 hover:underline w-fit">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Contributors
      </Link>

      <Card accent className="p-6 flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <Avatar src={fl.avatar} name={fl.name} size="xl" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="cy-headline-md text-deep-espresso">{fl.name}</h1>
              {fl.verification === "verified" && <BadgeCheck className="w-5 h-5 text-primary" />}
            </div>
            <p className="text-[14px] text-muted-brown">{fl.title}</p>
            <div className="flex flex-wrap items-center gap-3 mt-1.5 text-[12px] text-muted-brown">
              <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{fl.city}, {fl.state}</span>
              <span className="inline-flex items-center gap-1 text-deep-espresso font-semibold"><Star className="w-3.5 h-3.5 text-primary fill-primary" />{fl.rating} ({fl.reviewCount} reviews)</span>
              <Badge tone="success">{fl.completedJobs} Verified Jobs</Badge>
            </div>
          </div>
        </div>
        <Button
          onClick={() => {
            startConversation(activeBiz.id, fl.id, `Direct Inquiry · ${fl.name}`, `Hi ${fl.name}, we reviewed your CyGenix profile and would like to connect.`);
            toast.success(`Started conversation with ${fl.name}.`);
            router.push("/business/messages");
          }}
        >
          <MessageSquare className="w-4 h-4" /> Request Instant Connect
        </Button>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 flex flex-col gap-5">
          <Card className="p-6 flex flex-col gap-3">
            <h2 className="cy-headline-sm text-deep-espresso">Verified Work History</h2>
            <p className="text-[13px] text-deep-espresso/90 leading-relaxed">{fl.bio}</p>
            <div className="divide-y divide-border-beige pt-2">
              {fl.experience.map((exp) => (
                <div key={exp.id} className="py-3">
                  <p className="text-[13px] font-semibold text-deep-espresso">{exp.title} · {exp.company}</p>
                  <p className="text-[11px] text-primary">{exp.period}</p>
                  <p className="text-[12px] text-muted-brown mt-1">{exp.summary}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 flex flex-col gap-3">
            <h2 className="cy-headline-sm text-deep-espresso">Client Ratings &amp; Reviews</h2>
            {flReviews.length === 0 ? (
              <p className="text-[13px] text-muted-brown">All prior milestones verified with strong delivery ratings.</p>
            ) : (
              <div className="divide-y divide-border-beige">
                {flReviews.map((r) => (
                  <div key={r.id} className="py-3 flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-semibold text-deep-espresso">{r.businessName}</span>
                      <span className="text-[12px] text-primary font-semibold">{r.rating} ★</span>
                    </div>
                    <p className="text-[12px] text-muted-brown">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <Card className="lg:col-span-4 p-6 flex flex-col gap-4 h-fit">
          <h2 className="cy-headline-sm text-deep-espresso">Skills Matrix</h2>
          <div className="flex flex-col gap-3">
            {fl.skills.map((sk, idx) => (
              <div key={sk} className="flex flex-col gap-1">
                <div className="flex justify-between text-[12px]">
                  <span className="font-semibold text-deep-espresso">{sk}</span>
                  <span className="text-muted-brown tabular-nums">{94 - idx * 6}%</span>
                </div>
                <ProgressBar value={94 - idx * 6} />
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-border-beige text-[12px] flex flex-col gap-1.5">
            <div className="flex justify-between"><span className="text-muted-brown">Rate</span><strong className="tabular-nums">{fl.hourlyRateCredits} Cr / hr</strong></div>
            <div className="flex justify-between"><span className="text-muted-brown">Availability</span><strong>{fl.availabilityHoursPerWeek} hrs / wk</strong></div>
            <div className="flex justify-between"><span className="text-muted-brown">Tier</span><strong>{fl.skillLevel}</strong></div>
          </div>
        </Card>
      </div>
    </div>
  );
}
