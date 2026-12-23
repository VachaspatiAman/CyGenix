"use client";

import React, { useState } from "react";
import { Send, Bell, CheckCheck, ShieldAlert, Plus } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Field,
  Input,
  Modal,
  PageHeader,
  Select,
  StatusBadge,
  Tabs,
  Textarea,
} from "@/components/ui";
import { formatDate, formatRelativeTime } from "@/lib/format";
import type { UserRole } from "@/types";

export function MessagesScreen({ role }: { role: "BUSINESS" | "FREELANCER" }) {
  const conversations = useCygenixStore((s) => s.conversations);
  const sendMessage = useCygenixStore((s) => s.sendMessage);
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const activeFl = useCygenixStore((s) => s.getActiveFreelancer());

  const [selectedId, setSelectedId] = useState(conversations[0]?.id ?? "");
  const [draft, setDraft] = useState("");
  const active = conversations.find((c) => c.id === selectedId) ?? conversations[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!active || !draft.trim()) return;
    if (role === "BUSINESS") {
      sendMessage(active.id, draft, "BUSINESS", activeBiz.id, activeBiz.contactName);
    } else {
      sendMessage(active.id, draft, "FREELANCER", activeFl.id, activeFl.name);
    }
    setDraft("");
    toast.success("Message sent.");
  };

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        eyebrow={role === "BUSINESS" ? "Business Inbox" : "Contributor Inbox"}
        title={role === "BUSINESS" ? "Business Messaging Centre" : "Messaging Centre"}
        description="Coordinate scopes, deliverables, revisions, and milestone approvals in one archival thread."
      />

      {!active ? (
        <EmptyState
          title="No conversations yet"
          description="Connect with a contributor or submit a proposal to start a thread."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[540px]">
          <Card className="lg:col-span-4 p-4 flex flex-col gap-2">
            <h2 className="font-headline text-[20px] font-semibold text-deep-espresso px-1">
              Threads ({conversations.length})
            </h2>
            <div className="flex flex-col divide-y divide-border-beige">
              {conversations.map((c) => {
                const peerName = role === "BUSINESS" ? c.freelancerName : c.businessName;
                const peerAvatar = role === "BUSINESS" ? c.freelancerAvatar : c.businessAvatar;
                const unread = role === "BUSINESS" ? c.unreadForBusiness : c.unreadForFreelancer;
                const last = c.messages[c.messages.length - 1];
                const isSelected = c.id === active.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={`w-full text-left py-3 px-2.5 rounded-[10px] flex items-center gap-3 cursor-pointer transition-colors ${
                      isSelected ? "bg-soft-beige/80" : "hover:bg-warm-ivory"
                    }`}
                  >
                    <Avatar src={peerAvatar} name={peerName} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold text-deep-espresso truncate">
                          {peerName}
                        </span>
                        {unread > 0 && <Badge tone="primary">{unread}</Badge>}
                      </div>
                      <p className="text-[11px] text-primary truncate">{c.projectTitle}</p>
                      <p className="text-[11px] text-muted-brown truncate mt-0.5">
                        {last?.body ?? "No messages yet"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="lg:col-span-8 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-border-beige bg-soft-beige/40 flex items-center gap-3">
              <Avatar
                src={role === "BUSINESS" ? active.freelancerAvatar : active.businessAvatar}
                name={role === "BUSINESS" ? active.freelancerName : active.businessName}
                size="md"
              />
              <div>
                <h2 className="font-headline text-[20px] font-semibold text-deep-espresso leading-tight">
                  {role === "BUSINESS" ? active.freelancerName : active.businessName}
                </h2>
                <p className="text-[12px] text-muted-brown">{active.projectTitle}</p>
              </div>
            </div>

            <div className="flex-1 p-5 flex flex-col gap-3 overflow-y-auto bg-warm-ivory/40">
              {active.messages.map((m) => {
                const mine = m.senderRole === role;
                return (
                  <div
                    key={m.id}
                    className={`flex flex-col max-w-[78%] ${mine ? "self-end items-end" : "self-start items-start"}`}
                  >
                    <span className="text-[10px] text-muted-brown mb-1">
                      {m.senderName} · {formatRelativeTime(m.sentAt)}
                    </span>
                    <div
                      className={`px-4 py-2.5 rounded-[12px] text-[13px] leading-relaxed ${
                        mine
                          ? "bg-primary text-on-primary"
                          : "bg-card-surface border border-border-beige text-deep-espresso"
                      }`}
                    >
                      {m.body}
                    </div>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleSend}
              className="p-4 border-t border-border-beige bg-card-surface flex items-center gap-2.5"
            >
              <Input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Write a message..."
              />
              <Button type="submit">
                <Send className="w-4 h-4" />
                Send
              </Button>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

export function NotificationsScreen({ role }: { role: UserRole }) {
  const notifications = useCygenixStore((s) => s.notifications);
  const markNotificationRead = useCygenixStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useCygenixStore((s) => s.markAllNotificationsRead);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const list = notifications.filter(
    (n) =>
      (n.userRole === role || n.userRole === "ALL") &&
      (filter === "all" || !n.read)
  );

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        eyebrow="Updates & Alerts"
        title="Notifications Center"
        description="Track requirement activity, proposal shortlists, credit releases, and verification updates."
        actions={
          <Button variant="outline" onClick={() => markAllNotificationsRead(role)}>
            <CheckCheck className="w-4 h-4" />
            Mark All Read
          </Button>
        }
      />

      <Tabs
        value={filter}
        onChange={setFilter}
        items={[
          { value: "all", label: "All Updates", count: notifications.filter((n) => n.userRole === role || n.userRole === "ALL").length },
          { value: "unread", label: "Unread", count: notifications.filter((n) => (n.userRole === role || n.userRole === "ALL") && !n.read).length },
        ]}
      />

      <Card className="divide-y divide-border-beige">
        {list.length === 0 ? (
          <div className="p-10 text-center text-[13px] text-muted-brown">
            All caught up — no notifications match this filter.
          </div>
        ) : (
          list.map((n) => (
            <div
              key={n.id}
              className={`p-4 flex flex-wrap items-center justify-between gap-3 ${
                n.read ? "bg-card-surface" : "bg-primary-container/25"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-soft-beige text-primary flex items-center justify-center shrink-0">
                  <Bell className="w-4 h-4" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-semibold text-deep-espresso">{n.title}</p>
                    {!n.read && <Badge tone="primary">Unread</Badge>}
                  </div>
                  <p className="text-[12px] text-muted-brown mt-0.5">{n.body}</p>
                  <span className="text-[11px] text-muted-brown block mt-1">
                    {formatRelativeTime(n.createdAt)}
                  </span>
                </div>
              </div>
              {!n.read && (
                <Button size="sm" variant="outline" onClick={() => markNotificationRead(n.id)}>
                  Mark Read
                </Button>
              )}
            </div>
          ))
        )}
      </Card>
    </div>
  );
}

export function DisputesSupportScreen({ role }: { role: UserRole }) {
  const tickets = useCygenixStore((s) => s.tickets);
  const createTicket = useCygenixStore((s) => s.createTicket);
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const activeFl = useCygenixStore((s) => s.getActiveFreelancer());
  const faqs = useCygenixStore((s) => s.faqs);

  const [openModal, setOpenModal] = useState(false);
  const [type, setType] = useState<"support" | "dispute">("support");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [projectCode, setProjectCode] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) {
      toast.error("Please fill out subject and description.");
      return;
    }
    const res = createTicket({
      type,
      subject,
      description,
      priority,
      relatedProjectCode: projectCode || undefined,
      raisedById: role === "BUSINESS" ? activeBiz.id : role === "FREELANCER" ? activeFl.id : "admin-1",
      raisedByName: role === "BUSINESS" ? activeBiz.companyName : role === "FREELANCER" ? activeFl.name : "CyGenix Admin",
      raisedByRole: role,
    });
    if (res.ok) {
      toast.success(res.message);
      setOpenModal(false);
      setSubject("");
      setDescription("");
      setProjectCode("");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Resolution Center"
        title="Disputes, Files & Support"
        description="Escalate scope clarifications, file escrow disputes, or contact CyGenix support."
        actions={
          <Button onClick={() => setOpenModal(true)}>
            <Plus className="w-4 h-4" />
            Raise Ticket / Dispute
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 flex flex-col gap-3">
          {tickets.map((t) => (
            <Card key={t.id} className="p-5 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-primary" />
                  <span className="text-[12px] font-semibold text-primary tabular-nums">
                    {t.code}
                  </span>
                  <StatusBadge status={t.type} />
                  <StatusBadge status={t.priority} />
                </div>
                <StatusBadge status={t.status} />
              </div>
              <h3 className="font-headline text-[21px] font-semibold text-deep-espresso">
                {t.subject}
              </h3>
              <p className="text-[13px] text-muted-brown">{t.description}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-brown pt-2 border-t border-border-beige">
                <span>
                  Raised by <strong className="text-deep-espresso">{t.raisedByName}</strong>
                  {t.relatedProjectCode ? ` · ${t.relatedProjectCode}` : ""}
                </span>
                <span>{formatDate(t.createdAt)}</span>
              </div>
              {t.resolutionNote && (
                <div className="p-3 rounded-[8px] bg-success-container text-on-success-container text-[12px]">
                  <strong>Resolution:</strong> {t.resolutionNote}
                </div>
              )}
            </Card>
          ))}
        </div>

        <Card className="lg:col-span-4 p-5 flex flex-col gap-3 h-fit">
          <h2 className="font-headline text-[22px] font-semibold text-deep-espresso">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-border-beige">
            {faqs.filter((f) => f.published).map((f) => (
              <div key={f.id} className="py-3 flex flex-col gap-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-primary">
                  {f.category}
                </span>
                <p className="text-[13px] font-semibold text-deep-espresso">{f.question}</p>
                <p className="text-[12px] text-muted-brown leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        title="Raise a Support Ticket or Dispute"
        subtitle="Our operations desk reviews disputes within 1 business day."
      >
        <form onSubmit={handleCreate} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Type">
              <Select value={type} onChange={(e) => setType(e.target.value as "support" | "dispute")}>
                <option value="support">Support Ticket</option>
                <option value="dispute">Escrow Dispute</option>
              </Select>
            </Field>
            <Field label="Priority">
              <Select value={priority} onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </Select>
            </Field>
          </div>
          <Field label="Subject" required>
            <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Brief summary of the issue" />
          </Field>
          <Field label="Related Project Code (optional)">
            <Input value={projectCode} onChange={(e) => setProjectCode(e.target.value)} placeholder="e.g. CYG-1024" />
          </Field>
          <Field label="Details" required>
            <Textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the issue, timeline, or requested resolution..." />
          </Field>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpenModal(false)}>Cancel</Button>
            <Button type="submit">Submit Case</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
