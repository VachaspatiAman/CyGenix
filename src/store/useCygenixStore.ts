"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { createSeedState } from "@/data/seed";
import type {
  AccountStatus,
  Announcement,
  AuditLog,
  BusinessProfile,
  CategoryItem,
  Contract,
  CreditPackage,
  CygenixStateData,
  DemoSession,
  FaqItem,
  FreelancerProfile,
  PlatformSettings,
  PortfolioItem,
  Project,
  Proposal,
  ReviewItem,
  SolutionTemplate,
  SupportTicket,
  TicketStatus,
  UserRole,
  VerificationStatus,
} from "@/types";

interface ActionResult {
  ok: boolean;
  message: string;
  id?: string;
}

interface CygenixActions {
  // Auth & Demo
  loginDemo: (email: string, password: string) => ActionResult & { role?: UserRole };
  quickLoginRole: (role: UserRole) => DemoSession;
  logout: () => void;
  registerBusiness: (input: Partial<BusinessProfile> & { companyName: string; email: string; contactName: string }) => ActionResult;
  registerFreelancer: (input: Partial<FreelancerProfile> & { name: string; email: string }) => ActionResult;
  resetDemoData: () => void;

  // Helpers
  getActiveBusiness: () => BusinessProfile;
  getActiveFreelancer: () => FreelancerProfile;

  // Business actions
  updateBusinessProfile: (id: string, patch: Partial<BusinessProfile>) => ActionResult;
  purchaseCredits: (businessId: string, credits: number, label: string) => ActionResult;
  createProject: (input: Omit<Project, "id" | "code" | "proposalCount" | "createdAt" | "updatedAt">) => ActionResult;
  updateProject: (id: string, patch: Partial<Project>) => ActionResult;
  cancelProject: (id: string) => ActionResult;
  toggleShortlistFreelancer: (freelancerId: string) => void;
  acceptProposal: (proposalId: string) => ActionResult;
  shortlistProposal: (proposalId: string) => void;
  rejectProposal: (proposalId: string) => void;
  approveMilestone: (contractId: string, milestoneId: string) => ActionResult;
  requestMilestoneRevision: (contractId: string, milestoneId: string, note: string) => ActionResult;
  addReview: (review: Omit<ReviewItem, "id" | "createdAt">) => ActionResult;
  replyToReview: (reviewId: string, reply: string) => void;

  // Freelancer actions
  updateFreelancerProfile: (id: string, patch: Partial<FreelancerProfile>) => ActionResult;
  toggleSaveProject: (projectId: string) => void;
  submitProposal: (input: { projectId: string; freelancerId: string; proposedCredits: number; deliveryDays: number; coverLetter: string; approach: string }) => ActionResult;
  withdrawProposal: (proposalId: string) => ActionResult;
  submitMilestoneDeliverable: (contractId: string, milestoneId: string, note: string) => ActionResult;
  requestWithdrawal: (freelancerId: string, credits: number, method: "bank" | "upi", destination: string) => ActionResult;
  addPortfolioItem: (item: Omit<PortfolioItem, "id" | "completedDate">) => ActionResult;
  updateTemplate: (id: string, patch: Partial<SolutionTemplate>) => ActionResult;
  addTemplate: (item: Omit<SolutionTemplate, "id" | "deployments" | "rating" | "monthlyEarnings">) => ActionResult;

  // Messaging & Notifications
  sendMessage: (conversationId: string, body: string, senderRole: UserRole, senderId: string, senderName: string) => void;
  startConversation: (businessId: string, freelancerId: string, projectTitle: string, initialBody: string) => string;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: UserRole) => void;

  // Support / Disputes
  createTicket: (ticket: Omit<SupportTicket, "id" | "code" | "createdAt" | "status">) => ActionResult;
  updateTicketStatus: (id: string, status: TicketStatus, resolutionNote?: string) => void;

  // Super Admin actions
  setBusinessStatus: (id: string, status: AccountStatus, verification?: VerificationStatus) => void;
  setFreelancerStatus: (id: string, status: AccountStatus, verification?: VerificationStatus) => void;
  processWithdrawal: (id: string, action: "approve" | "settle" | "reject", adminNote?: string) => ActionResult;
  updateCreditPackage: (id: string, patch: Partial<CreditPackage>) => void;
  addCreditPackage: (pkg: Omit<CreditPackage, "id">) => void;
  addCategory: (cat: Omit<CategoryItem, "id" | "templateCount" | "contributorCount">) => void;
  deleteCategory: (id: string) => void;
  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;
  addFaq: (faq: Omit<FaqItem, "id">) => void;
  toggleFaqPublished: (id: string) => void;
  addAnnouncement: (ann: Omit<Announcement, "id" | "createdAt">) => void;
  updateSettings: (patch: Partial<PlatformSettings>) => void;
  pushNotification: (role: UserRole | "ALL", title: string, body: string, type?: "project" | "proposal" | "wallet" | "verification" | "system" | "message", href?: string) => void;
  pushAuditLog: (actorName: string, actorRole: UserRole, action: string, target: string, category: AuditLog["category"]) => void;
}

const uid = (prefix: string) =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

export type CygenixStore = CygenixStateData & CygenixActions;

export const useCygenixStore = create<CygenixStore>()(
  persist(
    (set, get) => ({
      ...createSeedState(),

      getActiveBusiness: () => {
        const s = get();
        if (s.session?.role === "BUSINESS") {
          return s.businesses.find((b) => b.id === s.session?.userId) ?? s.businesses[0];
        }
        return s.businesses[0];
      },

      getActiveFreelancer: () => {
        const s = get();
        if (s.session?.role === "FREELANCER") {
          return s.freelancers.find((f) => f.id === s.session?.userId) ?? s.freelancers[0];
        }
        return s.freelancers[0];
      },

      loginDemo: (email, password) => {
        const normalized = email.trim().toLowerCase();
        if (password !== "Cygenix123!") {
          return { ok: false, message: "Invalid demo password. Use Cygenix123! for demo accounts." };
        }
        if (normalized === "admin@cygenix.demo") {
          const session: DemoSession = {
            userId: "admin-1",
            role: "SUPER_ADMIN",
            name: "CyGenix Admin",
            email: "admin@cygenix.demo",
          };
          set({ session });
          get().pushAuditLog(session.name, "SUPER_ADMIN", "Signed in to Admin Console", session.email, "auth");
          return { ok: true, message: "Welcome back, Super Admin.", role: "SUPER_ADMIN" };
        }
        const biz = get().businesses.find((b) => b.email.toLowerCase() === normalized);
        if (biz) {
          if (biz.status === "suspended") {
            return { ok: false, message: "This business account is currently suspended." };
          }
          const session: DemoSession = {
            userId: biz.id,
            role: "BUSINESS",
            name: biz.companyName,
            email: biz.email,
          };
          set({ session });
          return { ok: true, message: `Signed in as ${biz.companyName}.`, role: "BUSINESS" };
        }
        const fl = get().freelancers.find((f) => f.email.toLowerCase() === normalized);
        if (fl) {
          if (fl.status === "suspended") {
            return { ok: false, message: "This freelancer account is currently suspended." };
          }
          const session: DemoSession = {
            userId: fl.id,
            role: "FREELANCER",
            name: fl.name,
            email: fl.email,
          };
          set({ session });
          return { ok: true, message: `Signed in as ${fl.name}.`, role: "FREELANCER" };
        }
        return { ok: false, message: "Account not found. Try business@cygenix.demo, freelancer@cygenix.demo, or admin@cygenix.demo." };
      },

      quickLoginRole: (role) => {
        const s = get();
        const session: DemoSession =
          role === "BUSINESS"
            ? {
                userId: s.businesses[0].id,
                role: "BUSINESS",
                name: s.businesses[0].companyName,
                email: s.businesses[0].email,
              }
            : role === "FREELANCER"
            ? {
                userId: s.freelancers[0].id,
                role: "FREELANCER",
                name: s.freelancers[0].name,
                email: s.freelancers[0].email,
              }
            : {
                userId: "admin-1",
                role: "SUPER_ADMIN",
                name: "CyGenix Admin",
                email: "admin@cygenix.demo",
              };
        set({ session });
        return session;
      },

      logout: () => set({ session: null }),

      registerBusiness: (input) => {
        const id = uid("biz");
        const email = input.email.trim().toLowerCase();
        if (get().businesses.some((b) => b.email.toLowerCase() === email)) {
          return { ok: false, message: "A business with this email already exists." };
        }
        const newBiz: BusinessProfile = {
          id,
          userId: `user-${id}`,
          companyName: input.companyName,
          contactName: input.contactName,
          email,
          phone: input.phone ?? "+91 98200 00000",
          industry: input.industry ?? "Technology & Operations",
          size: input.size ?? "11–50 employees",
          city: input.city ?? "Bengaluru",
          state: input.state ?? "Karnataka",
          gstin: input.gstin ?? "29AABCT0000R1Z5",
          website: input.website ?? "",
          description: input.description ?? `${input.companyName} joined CyGenix to streamline operational deliverables.`,
          avatar: "/images/avatar_technova.jpg",
          verification: "in_review",
          status: "active",
          rating: 5.0,
          reviewCount: 0,
          availableCredits: 0,
          reservedCredits: 0,
          spentCredits: 0,
          refundedCredits: 0,
          purchasedCredits: 0,
          activeProjects: 0,
          completedProjects: 0,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          businesses: [newBiz, ...s.businesses],
          session: { userId: id, role: "BUSINESS", name: newBiz.companyName, email },
        }));
        get().pushAuditLog(newBiz.companyName, "BUSINESS", "Registered new business account", email, "auth");
        return { ok: true, message: "Business account created.", id };
      },

      registerFreelancer: (input) => {
        const id = uid("fl");
        const email = input.email.trim().toLowerCase();
        if (get().freelancers.some((f) => f.email.toLowerCase() === email)) {
          return { ok: false, message: "A contributor with this email already exists." };
        }
        const newFl: FreelancerProfile = {
          id,
          userId: `user-${id}`,
          name: input.name,
          email,
          phone: input.phone ?? "+91 98450 00000",
          title: input.title ?? "Independent Contributor",
          bio: input.bio ?? "Ready to solve real SME operational problems and build verified work history.",
          city: input.city ?? "Pune",
          state: input.state ?? "Maharashtra",
          avatar: "/images/avatar_arjun.jpg",
          skills: input.skills ?? ["UI/UX", "React"],
          interests: input.interests ?? ["Development"],
          hourlyRateCredits: input.hourlyRateCredits ?? 8,
          availabilityHoursPerWeek: input.availabilityHoursPerWeek ?? 20,
          availabilityStatus: "available",
          skillLevel: "Level 1 · Starter",
          profileCompletion: 65,
          verificationStagesDone: 2,
          verification: "in_review",
          status: "active",
          rating: 5.0,
          reviewCount: 0,
          completedJobs: 0,
          availableEarnings: 0,
          pendingEarnings: 0,
          reservedWithdrawalCredits: 0,
          withdrawnCredits: 0,
          rejectedWithdrawalCredits: 0,
          lifetimeEarnings: 0,
          upiId: input.upiId ?? "",
          bankLabel: "HDFC Bank",
          bankLast4: "0000",
          experience: [],
          education: [],
          certifications: [],
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          freelancers: [newFl, ...s.freelancers],
          session: { userId: id, role: "FREELANCER", name: newFl.name, email },
        }));
        get().pushAuditLog(newFl.name, "FREELANCER", "Registered new contributor account", email, "auth");
        return { ok: true, message: "Contributor account created.", id };
      },

      resetDemoData: () => {
        const fresh = createSeedState();
        set(fresh);
      },

      updateBusinessProfile: (id, patch) => {
        set((s) => ({
          businesses: s.businesses.map((b) => (b.id === id ? { ...b, ...patch } : b)),
        }));
        return { ok: true, message: "Business profile updated." };
      },

      purchaseCredits: (businessId, credits, label) => {
        if (credits <= 0 || Number.isNaN(credits)) {
          return { ok: false, message: "Credit amount must be greater than zero." };
        }
        const biz = get().businesses.find((b) => b.id === businessId);
        if (!biz) return { ok: false, message: "Business account not found." };
        const txnId = `TXN-${Date.now().toString().slice(-8)}`;
        set((s) => ({
          businesses: s.businesses.map((b) =>
            b.id === businessId
              ? {
                  ...b,
                  availableCredits: b.availableCredits + credits,
                  purchasedCredits: b.purchasedCredits + credits,
                }
              : b
          ),
          transactions: [
            {
              id: txnId,
              userId: biz.id,
              userName: biz.companyName,
              role: "BUSINESS",
              type: "purchase",
              amount: credits,
              direction: "in",
              description: `Demo credit purchase · ${label}`,
              status: "completed",
              date: new Date().toISOString(),
            },
            ...s.transactions,
          ],
        }));
        get().pushNotification(
          "BUSINESS",
          "Credits Added",
          `${credits} Credits (${label}) added to ${biz.companyName}.`,
          "wallet",
          "/business/wallet"
        );
        get().pushAuditLog(biz.companyName, "BUSINESS", "Purchased demo credits", `${credits} Cr · ${label}`, "wallet");
        return { ok: true, message: `${credits} Credits added via ${label}.`, id: txnId };
      },

      createProject: (input) => {
        const id = uid("proj");
        const code = `CYG-${1050 + get().projects.length}`;
        const now = new Date().toISOString();
        const project: Project = {
          ...input,
          id,
          code,
          proposalCount: 0,
          createdAt: now,
          updatedAt: now,
        };
        set((s) => ({
          projects: [project, ...s.projects],
          businesses: s.businesses.map((b) =>
            b.id === input.businessId ? { ...b, activeProjects: b.activeProjects + (input.status === "open" ? 1 : 0) } : b
          ),
        }));
        get().pushNotification("FREELANCER", "New Opportunity Published", `${input.businessName} posted "${input.title}" (${input.budgetCredits} Cr).`, "project", "/freelancer/explore");
        get().pushAuditLog(input.businessName, "BUSINESS", `Created project ${code}`, input.title, "project");
        return { ok: true, message: `Requirement ${code} created.`, id };
      },

      updateProject: (id, patch) => {
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p
          ),
        }));
        return { ok: true, message: "Requirement updated." };
      },

      cancelProject: (id) => {
        const proj = get().projects.find((p) => p.id === id);
        if (!proj) return { ok: false, message: "Project not found." };
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id ? { ...p, status: "cancelled", updatedAt: new Date().toISOString() } : p
          ),
        }));
        get().pushAuditLog(proj.businessName, "BUSINESS", `Cancelled requirement ${proj.code}`, proj.title, "project");
        return { ok: true, message: `Requirement ${proj.code} cancelled.` };
      },

      toggleShortlistFreelancer: (freelancerId) => {
        set((s) => ({
          shortlistedFreelancerIds: s.shortlistedFreelancerIds.includes(freelancerId)
            ? s.shortlistedFreelancerIds.filter((x) => x !== freelancerId)
            : [...s.shortlistedFreelancerIds, freelancerId],
        }));
      },

      shortlistProposal: (proposalId) => {
        set((s) => ({
          proposals: s.proposals.map((p) => (p.id === proposalId ? { ...p, status: "shortlisted" } : p)),
        }));
      },

      rejectProposal: (proposalId) => {
        set((s) => ({
          proposals: s.proposals.map((p) => (p.id === proposalId ? { ...p, status: "rejected" } : p)),
        }));
      },

      acceptProposal: (proposalId) => {
        const s = get();
        const prop = s.proposals.find((p) => p.id === proposalId);
        if (!prop) return { ok: false, message: "Proposal not found." };
        if (prop.status === "accepted") return { ok: false, message: "Proposal already accepted." };
        const biz = s.businesses.find((b) => b.id === prop.businessId);
        if (!biz) return { ok: false, message: "Business not found." };
        if (biz.availableCredits < prop.proposedCredits) {
          return {
            ok: false,
            message: `Insufficient available credits (${biz.availableCredits} Cr). Buy ${prop.proposedCredits - biz.availableCredits} more Cr first.`,
          };
        }
        const ctrId = uid("ctr");
        const code = `WS-${2120 + s.contracts.length}`;
        const m1 = Math.round(prop.proposedCredits * 0.4);
        const m2 = prop.proposedCredits - m1;
        const proj = s.projects.find((p) => p.id === prop.projectId);
        const newContract: Contract = {
          id: ctrId,
          code,
          projectId: prop.projectId,
          projectTitle: prop.projectTitle,
          businessId: prop.businessId,
          businessName: prop.businessName,
          freelancerId: prop.freelancerId,
          freelancerName: prop.freelancerName,
          freelancerAvatar: prop.freelancerAvatar,
          totalCredits: prop.proposedCredits,
          escrowCredits: prop.proposedCredits,
          releasedCredits: 0,
          progress: 10,
          status: "active",
          startDate: new Date().toISOString(),
          deadline: new Date(Date.now() + prop.deliveryDays * 86400000).toISOString(),
          image: proj?.image ?? "/images/project_website_dev.jpg",
          milestones: [
            { id: uid("ms"), title: "Initial Scope & Draft Deliverable", credits: m1, dueDate: new Date(Date.now() + Math.ceil(prop.deliveryDays / 2) * 86400000).toISOString(), status: "in_progress" },
            { id: uid("ms"), title: "Final Delivery & Handover", credits: m2, dueDate: new Date(Date.now() + prop.deliveryDays * 86400000).toISOString(), status: "pending" },
          ],
        };
        const txnId = `TXN-${Date.now().toString().slice(-8)}`;
        set((st) => ({
          businesses: st.businesses.map((b) =>
            b.id === biz.id
              ? {
                  ...b,
                  availableCredits: b.availableCredits - prop.proposedCredits,
                  reservedCredits: b.reservedCredits + prop.proposedCredits,
                }
              : b
          ),
          freelancers: st.freelancers.map((f) =>
            f.id === prop.freelancerId
              ? { ...f, pendingEarnings: f.pendingEarnings + prop.proposedCredits }
              : f
          ),
          proposals: st.proposals.map((p) => {
            if (p.id === prop.id) return { ...p, status: "accepted" };
            if (p.projectId === prop.projectId && p.status === "pending") return { ...p, status: "rejected" };
            return p;
          }),
          projects: st.projects.map((p) =>
            p.id === prop.projectId ? { ...p, status: "in_progress" } : p
          ),
          contracts: [newContract, ...st.contracts],
          transactions: [
            {
              id: txnId,
              userId: biz.id,
              userName: biz.companyName,
              role: "BUSINESS",
              type: "reserve",
              amount: prop.proposedCredits,
              direction: "out",
              description: `Escrow reserved for ${code} · Hired ${prop.freelancerName}`,
              status: "reserved",
              projectId: prop.projectId,
              projectCode: proj?.code,
              date: new Date().toISOString(),
            },
            ...st.transactions,
          ],
        }));
        get().pushNotification("FREELANCER", "Proposal Accepted!", `${biz.companyName} hired you for "${prop.projectTitle}" (${prop.proposedCredits} Cr in escrow).`, "proposal", "/freelancer/projects");
        get().pushAuditLog(biz.companyName, "BUSINESS", `Hired ${prop.freelancerName} (${code})`, `${prop.proposedCredits} Cr reserved`, "wallet");
        return { ok: true, message: `Hired ${prop.freelancerName}. ${prop.proposedCredits} Cr moved to escrow (${code}).`, id: ctrId };
      },

      approveMilestone: (contractId, milestoneId) => {
        const s = get();
        const ctr = s.contracts.find((c) => c.id === contractId);
        if (!ctr) return { ok: false, message: "Contract not found." };
        const ms = ctr.milestones.find((m) => m.id === milestoneId);
        if (!ms) return { ok: false, message: "Milestone not found." };
        if (ms.status === "approved") return { ok: false, message: "Milestone already approved." };
        const amount = ms.credits;
        const biz = s.businesses.find((b) => b.id === ctr.businessId);
        const feePct = s.settings.platformFeePercent;
        const feeCredits = Math.round((amount * feePct) / 100);
        const netFreelancer = Math.max(0, amount - feeCredits);

        const updatedMilestones = ctr.milestones.map((m) =>
          m.id === milestoneId ? { ...m, status: "approved" as const } : m
        );
        const allDone = updatedMilestones.every((m) => m.status === "approved");
        const completedCount = updatedMilestones.filter((m) => m.status === "approved").length;
        const newProgress = Math.round((completedCount / updatedMilestones.length) * 100);
        const now = new Date().toISOString();
        const txnSpend = `TXN-${Date.now().toString().slice(-8)}A`;
        const txnEarn = `TXN-${Date.now().toString().slice(-8)}B`;

        set((st) => ({
          contracts: st.contracts.map((c) =>
            c.id === contractId
              ? {
                  ...c,
                  milestones: updatedMilestones,
                  escrowCredits: Math.max(0, c.escrowCredits - amount),
                  releasedCredits: c.releasedCredits + amount,
                  progress: newProgress,
                  status: allDone ? "completed" : "active",
                }
              : c
          ),
          projects: allDone
            ? st.projects.map((p) => (p.id === ctr.projectId ? { ...p, status: "completed" } : p))
            : st.projects,
          businesses: st.businesses.map((b) =>
            b.id === ctr.businessId
              ? {
                  ...b,
                  reservedCredits: Math.max(0, b.reservedCredits - amount),
                  spentCredits: b.spentCredits + amount,
                  completedProjects: allDone ? b.completedProjects + 1 : b.completedProjects,
                }
              : b
          ),
          freelancers: st.freelancers.map((f) =>
            f.id === ctr.freelancerId
              ? {
                  ...f,
                  pendingEarnings: Math.max(0, f.pendingEarnings - amount),
                  availableEarnings: f.availableEarnings + netFreelancer,
                  lifetimeEarnings: f.lifetimeEarnings + netFreelancer,
                  completedJobs: allDone ? f.completedJobs + 1 : f.completedJobs,
                }
              : f
          ),
          transactions: [
            {
              id: txnEarn,
              userId: ctr.freelancerId,
              userName: ctr.freelancerName,
              role: "FREELANCER",
              type: "earn",
              amount: netFreelancer,
              direction: "in",
              description: `Milestone approved · ${ctr.code} (${ms.title})`,
              status: "completed",
              projectId: ctr.projectId,
              projectCode: ctr.code,
              date: now,
            },
            {
              id: txnSpend,
              userId: ctr.businessId,
              userName: biz?.companyName ?? ctr.businessName,
              role: "BUSINESS",
              type: "spend",
              amount,
              direction: "out",
              description: `Escrow released to ${ctr.freelancerName} · ${ctr.code}`,
              status: "completed",
              projectId: ctr.projectId,
              projectCode: ctr.code,
              date: now,
            },
            ...st.transactions,
          ],
        }));
        get().pushNotification("FREELANCER", "Milestone Approved & Paid", `${netFreelancer} Credits released for ${ctr.code}.`, "wallet", "/freelancer/wallet");
        get().pushAuditLog(ctr.businessName, "BUSINESS", `Approved milestone (${ctr.code})`, `${netFreelancer} Cr released to ${ctr.freelancerName}`, "wallet");
        return { ok: true, message: `Released ${netFreelancer} Cr to ${ctr.freelancerName}.` };
      },

      requestMilestoneRevision: (contractId, milestoneId, note) => {
        set((s) => ({
          contracts: s.contracts.map((c) =>
            c.id === contractId
              ? {
                  ...c,
                  status: "revision_requested",
                  milestones: c.milestones.map((m) =>
                    m.id === milestoneId
                      ? { ...m, status: "revision_requested", deliverableNote: note }
                      : m
                  ),
                }
              : c
          ),
        }));
        return { ok: true, message: "Revision requested from contributor." };
      },

      addReview: (review) => {
        const id = uid("rev");
        set((s) => ({
          reviews: [{ ...review, id, createdAt: new Date().toISOString() }, ...s.reviews],
        }));
        return { ok: true, message: "Review published.", id };
      },

      replyToReview: (reviewId, reply) => {
        set((s) => ({
          reviews: s.reviews.map((r) => (r.id === reviewId ? { ...r, reply } : r)),
        }));
      },

      updateFreelancerProfile: (id, patch) => {
        set((s) => ({
          freelancers: s.freelancers.map((f) => (f.id === id ? { ...f, ...patch } : f)),
        }));
        return { ok: true, message: "Profile updated." };
      },

      toggleSaveProject: (projectId) => {
        set((s) => ({
          savedProjectIds: s.savedProjectIds.includes(projectId)
            ? s.savedProjectIds.filter((id) => id !== projectId)
            : [...s.savedProjectIds, projectId],
        }));
      },

      submitProposal: (input) => {
        const s = get();
        const proj = s.projects.find((p) => p.id === input.projectId);
        const fl = s.freelancers.find((f) => f.id === input.freelancerId);
        if (!proj || !fl) return { ok: false, message: "Project or freelancer not found." };
        if (s.proposals.some((p) => p.projectId === proj.id && p.freelancerId === fl.id && p.status !== "withdrawn")) {
          return { ok: false, message: "You already have an active proposal for this project." };
        }
        const id = uid("prop");
        const newProp: Proposal = {
          id,
          projectId: proj.id,
          projectTitle: proj.title,
          businessId: proj.businessId,
          businessName: proj.businessName,
          freelancerId: fl.id,
          freelancerName: fl.name,
          freelancerTitle: fl.title,
          freelancerAvatar: fl.avatar,
          freelancerRating: fl.rating,
          proposedCredits: input.proposedCredits,
          deliveryDays: input.deliveryDays,
          coverLetter: input.coverLetter,
          approach: input.approach,
          status: "pending",
          createdAt: new Date().toISOString(),
        };
        set((st) => ({
          proposals: [newProp, ...st.proposals],
          projects: st.projects.map((p) =>
            p.id === proj.id ? { ...p, proposalCount: p.proposalCount + 1 } : p
          ),
        }));
        get().pushNotification("BUSINESS", "New Proposal Received", `${fl.name} submitted a proposal (${input.proposedCredits} Cr) for "${proj.title}".`, "proposal", "/business/proposals");
        return { ok: true, message: "Proposal submitted.", id };
      },

      withdrawProposal: (proposalId) => {
        set((s) => ({
          proposals: s.proposals.map((p) =>
            p.id === proposalId ? { ...p, status: "withdrawn" } : p
          ),
        }));
        return { ok: true, message: "Proposal withdrawn." };
      },

      submitMilestoneDeliverable: (contractId, milestoneId, note) => {
        set((s) => ({
          contracts: s.contracts.map((c) =>
            c.id === contractId
              ? {
                  ...c,
                  status: "in_review",
                  milestones: c.milestones.map((m) =>
                    m.id === milestoneId
                      ? { ...m, status: "submitted", deliverableNote: note, submittedAt: new Date().toISOString() }
                      : m
                  ),
                }
              : c
          ),
        }));
        get().pushNotification("BUSINESS", "Deliverable Submitted", "A contributor submitted work for review and escrow release.", "project", "/business/contracts");
        return { ok: true, message: "Deliverable submitted for business review." };
      },

      requestWithdrawal: (freelancerId, credits, method, destination) => {
        const s = get();
        const fl = s.freelancers.find((f) => f.id === freelancerId);
        if (!fl) return { ok: false, message: "Freelancer not found." };
        if (credits < s.settings.minWithdrawalCredits) {
          return { ok: false, message: `Minimum withdrawal is ${s.settings.minWithdrawalCredits} Credits.` };
        }
        if (credits > fl.availableEarnings) {
          return { ok: false, message: `Insufficient balance (${fl.availableEarnings} Cr available).` };
        }
        const id = uid("wd");
        const reference = `WD-2026-${Math.floor(1200 + Math.random() * 8000)}`;
        const inrAmount = credits * s.settings.creditToInrRate;
        const txnId = `TXN-${Date.now().toString().slice(-8)}`;
        set((st) => ({
          freelancers: st.freelancers.map((f) =>
            f.id === freelancerId
              ? {
                  ...f,
                  availableEarnings: f.availableEarnings - credits,
                  reservedWithdrawalCredits: f.reservedWithdrawalCredits + credits,
                }
              : f
          ),
          withdrawals: [
            {
              id,
              reference,
              freelancerId: fl.id,
              freelancerName: fl.name,
              freelancerEmail: fl.email,
              credits,
              inrAmount,
              method,
              destination,
              status: "pending",
              requestedAt: new Date().toISOString(),
            },
            ...st.withdrawals,
          ],
          transactions: [
            {
              id: txnId,
              userId: fl.id,
              userName: fl.name,
              role: "FREELANCER",
              type: "withdrawal_reserve",
              amount: credits,
              direction: "out",
              description: `Withdrawal requested · ${reference} (${destination})`,
              status: "pending",
              date: new Date().toISOString(),
            },
            ...st.transactions,
          ],
        }));
        get().pushNotification("SUPER_ADMIN", "New Withdrawal Request", `${fl.name} requested ${credits} Cr to ${destination}.`, "wallet", "/admin/withdrawals");
        get().pushAuditLog(fl.name, "FREELANCER", `Requested withdrawal ${reference}`, `${credits} Cr · ${destination}`, "withdrawal");
        return { ok: true, message: `Withdrawal ${reference} submitted for ${credits} Cr.`, id };
      },

      addPortfolioItem: (item) => {
        const id = uid("pf");
        set((s) => ({
          portfolio: [{ ...item, id, completedDate: new Date().toISOString() }, ...s.portfolio],
        }));
        return { ok: true, message: "Case study added to portfolio.", id };
      },

      updateTemplate: (id, patch) => {
        set((s) => ({
          templates: s.templates.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        }));
        return { ok: true, message: "Template updated." };
      },

      addTemplate: (item) => {
        const id = uid("tpl");
        set((s) => ({
          templates: [{ ...item, id, deployments: 0, rating: 5.0, monthlyEarnings: 0 }, ...s.templates],
        }));
        return { ok: true, message: "Template created.", id };
      },

      sendMessage: (conversationId, body, senderRole, senderId, senderName) => {
        if (!body.trim()) return;
        const msgId = uid("msg");
        const now = new Date().toISOString();
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  updatedAt: now,
                  unreadForBusiness: senderRole === "FREELANCER" ? c.unreadForBusiness + 1 : 0,
                  unreadForFreelancer: senderRole === "BUSINESS" ? c.unreadForFreelancer + 1 : 0,
                  messages: [...c.messages, { id: msgId, senderId, senderName, senderRole, body: body.trim(), sentAt: now }],
                }
              : c
          ),
        }));
      },

      startConversation: (businessId, freelancerId, projectTitle, initialBody) => {
        const s = get();
        const existing = s.conversations.find(
          (c) => c.businessId === businessId && c.freelancerId === freelancerId
        );
        if (existing) {
          const biz = s.businesses.find((b) => b.id === businessId);
          if (initialBody.trim() && biz) {
            get().sendMessage(existing.id, initialBody, "BUSINESS", biz.id, biz.contactName);
          }
          return existing.id;
        }
        const id = uid("conv");
        const biz = s.businesses.find((b) => b.id === businessId) ?? s.businesses[0];
        const fl = s.freelancers.find((f) => f.id === freelancerId) ?? s.freelancers[0];
        const now = new Date().toISOString();
        set((st) => ({
          conversations: [
            {
              id,
              participantIds: [biz.id, fl.id],
              businessId: biz.id,
              businessName: biz.companyName,
              businessAvatar: biz.avatar,
              freelancerId: fl.id,
              freelancerName: fl.name,
              freelancerAvatar: fl.avatar,
              projectTitle,
              unreadForBusiness: 0,
              unreadForFreelancer: 1,
              updatedAt: now,
              messages: [
                {
                  id: uid("msg"),
                  senderId: biz.id,
                  senderName: biz.contactName,
                  senderRole: "BUSINESS",
                  body: initialBody.trim() || `Hi ${fl.name}, let's connect regarding ${projectTitle}.`,
                  sentAt: now,
                },
              ],
            },
            ...st.conversations,
          ],
        }));
        return id;
      },

      markNotificationRead: (id) => {
        set((s) => ({
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        }));
      },

      markAllNotificationsRead: (role) => {
        set((s) => ({
          notifications: s.notifications.map((n) =>
            n.userRole === role || n.userRole === "ALL" ? { ...n, read: true } : n
          ),
        }));
      },

      createTicket: (ticket) => {
        const id = uid("tkt");
        const code = `${ticket.type === "dispute" ? "DSP" : "SUP"}-2026-${Math.floor(300 + Math.random() * 699)}`;
        set((s) => ({
          tickets: [{ ...ticket, id, code, status: "open", createdAt: new Date().toISOString() }, ...s.tickets],
        }));
        get().pushAuditLog(ticket.raisedByName, ticket.raisedByRole, `Opened ${ticket.type} ${code}`, ticket.subject, "dispute");
        return { ok: true, message: `Ticket ${code} created.`, id };
      },

      updateTicketStatus: (id, status, resolutionNote) => {
        set((s) => ({
          tickets: s.tickets.map((t) => (t.id === id ? { ...t, status, resolutionNote: resolutionNote ?? t.resolutionNote } : t)),
        }));
      },

      setBusinessStatus: (id, status, verification) => {
        const biz = get().businesses.find((b) => b.id === id);
        set((s) => ({
          businesses: s.businesses.map((b) =>
            b.id === id ? { ...b, status, verification: verification ?? b.verification } : b
          ),
        }));
        if (biz) {
          get().pushAuditLog("CyGenix Admin", "SUPER_ADMIN", `Updated business status to ${status}`, biz.companyName, "verification");
        }
      },

      setFreelancerStatus: (id, status, verification) => {
        const fl = get().freelancers.find((f) => f.id === id);
        set((s) => ({
          freelancers: s.freelancers.map((f) =>
            f.id === id ? { ...f, status, verification: verification ?? f.verification } : f
          ),
        }));
        if (fl) {
          get().pushAuditLog("CyGenix Admin", "SUPER_ADMIN", `Updated freelancer status to ${status}`, fl.name, "verification");
        }
      },

      processWithdrawal: (id, action, adminNote) => {
        const s = get();
        const wd = s.withdrawals.find((w) => w.id === id);
        if (!wd) return { ok: false, message: "Withdrawal not found." };
        const now = new Date().toISOString();
        if (action === "approve") {
          set((st) => ({
            withdrawals: st.withdrawals.map((w) =>
              w.id === id ? { ...w, status: "approved", processedAt: now, adminNote } : w
            ),
          }));
          get().pushAuditLog("CyGenix Admin", "SUPER_ADMIN", `Approved withdrawal ${wd.reference}`, `${wd.freelancerName} · ${wd.credits} Cr`, "withdrawal");
          return { ok: true, message: `${wd.reference} approved.` };
        }
        if (action === "settle") {
          const txnId = `TXN-${Date.now().toString().slice(-8)}`;
          set((st) => ({
            withdrawals: st.withdrawals.map((w) =>
              w.id === id ? { ...w, status: "settled", processedAt: now, adminNote } : w
            ),
            freelancers: st.freelancers.map((f) =>
              f.id === wd.freelancerId
                ? {
                    ...f,
                    reservedWithdrawalCredits: Math.max(0, f.reservedWithdrawalCredits - wd.credits),
                    withdrawnCredits: f.withdrawnCredits + wd.credits,
                  }
                : f
            ),
            transactions: [
              {
                id: txnId,
                userId: wd.freelancerId,
                userName: wd.freelancerName,
                role: "FREELANCER",
                type: "withdrawal",
                amount: wd.credits,
                direction: "out",
                description: `Withdrawal settled · ${wd.reference} (${wd.destination})`,
                status: "completed",
                date: now,
              },
              ...st.transactions,
            ],
          }));
          get().pushNotification("FREELANCER", "Withdrawal Settled", `${wd.credits} Cr settled to ${wd.destination}.`, "wallet", "/freelancer/wallet");
          get().pushAuditLog("CyGenix Admin", "SUPER_ADMIN", `Settled withdrawal ${wd.reference}`, `${wd.freelancerName} · ${wd.credits} Cr`, "withdrawal");
          return { ok: true, message: `${wd.reference} marked settled.` };
        }
        // Reject & refund credits to freelancer availableEarnings
        const txnId = `TXN-${Date.now().toString().slice(-8)}`;
        set((st) => ({
          withdrawals: st.withdrawals.map((w) =>
            w.id === id ? { ...w, status: "rejected", processedAt: now, adminNote: adminNote ?? "Rejected by Super Admin — credits restored." } : w
          ),
          freelancers: st.freelancers.map((f) =>
            f.id === wd.freelancerId
              ? {
                  ...f,
                  reservedWithdrawalCredits: Math.max(0, f.reservedWithdrawalCredits - wd.credits),
                  availableEarnings: f.availableEarnings + wd.credits,
                  rejectedWithdrawalCredits: f.rejectedWithdrawalCredits + wd.credits,
                }
              : f
          ),
          transactions: [
            {
              id: txnId,
              userId: wd.freelancerId,
              userName: wd.freelancerName,
              role: "FREELANCER",
              type: "withdrawal_refund",
              amount: wd.credits,
              direction: "in",
              description: `Withdrawal rejected & refunded · ${wd.reference}`,
              status: "refunded",
              date: now,
            },
            ...st.transactions,
          ],
        }));
        get().pushNotification("FREELANCER", "Withdrawal Rejected", `${wd.reference} was rejected and ${wd.credits} Cr restored to your balance.`, "wallet", "/freelancer/wallet");
        get().pushAuditLog("CyGenix Admin", "SUPER_ADMIN", `Rejected withdrawal ${wd.reference}`, `${wd.credits} Cr restored to ${wd.freelancerName}`, "withdrawal");
        return { ok: true, message: `${wd.reference} rejected and ${wd.credits} Cr restored.` };
      },

      updateCreditPackage: (id, patch) => {
        set((s) => ({
          creditPackages: s.creditPackages.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        }));
      },

      addCreditPackage: (pkg) => {
        set((s) => ({
          creditPackages: [...s.creditPackages, { ...pkg, id: uid("pkg") }],
        }));
      },

      addCategory: (cat) => {
        set((s) => ({
          categories: [...s.categories, { ...cat, id: uid("cat"), templateCount: 0, contributorCount: 0 }],
        }));
      },

      deleteCategory: (id) => {
        set((s) => ({
          categories: s.categories.filter((c) => c.id !== id),
        }));
      },

      addSkill: (skill) => {
        const clean = skill.trim();
        if (!clean) return;
        set((s) => ({
          skills: s.skills.includes(clean) ? s.skills : [...s.skills, clean],
        }));
      },

      removeSkill: (skill) => {
        set((s) => ({ skills: s.skills.filter((sk) => sk !== skill) }));
      },

      addFaq: (faq) => {
        set((s) => ({ faqs: [{ ...faq, id: uid("faq") }, ...s.faqs] }));
      },

      toggleFaqPublished: (id) => {
        set((s) => ({
          faqs: s.faqs.map((f) => (f.id === id ? { ...f, published: !f.published } : f)),
        }));
      },

      addAnnouncement: (ann) => {
        set((s) => ({
          announcements: [{ ...ann, id: uid("ann"), createdAt: new Date().toISOString() }, ...s.announcements],
        }));
      },

      updateSettings: (patch) => {
        set((s) => ({ settings: { ...s.settings, ...patch } }));
        get().pushAuditLog("CyGenix Admin", "SUPER_ADMIN", "Updated platform settings", Object.keys(patch).join(", "), "settings");
      },

      pushNotification: (userRole, title, body, type = "system", href) => {
        set((s) => ({
          notifications: [
            { id: uid("n"), userRole, title, body, type, read: false, createdAt: new Date().toISOString(), href },
            ...s.notifications,
          ],
        }));
      },

      pushAuditLog: (actorName, actorRole, action, target, category) => {
        set((s) => ({
          auditLogs: [
            { id: uid("aud"), actorName, actorRole, action, target, category, createdAt: new Date().toISOString() },
            ...s.auditLogs,
          ],
        }));
      },
    }),
    {
      name: "cygenix-demo-store-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        session: state.session,
        businesses: state.businesses,
        freelancers: state.freelancers,
        projects: state.projects,
        proposals: state.proposals,
        contracts: state.contracts,
        transactions: state.transactions,
        withdrawals: state.withdrawals,
        creditPackages: state.creditPackages,
        templates: state.templates,
        categories: state.categories,
        skills: state.skills,
        portfolio: state.portfolio,
        conversations: state.conversations,
        notifications: state.notifications,
        reviews: state.reviews,
        tickets: state.tickets,
        auditLogs: state.auditLogs,
        faqs: state.faqs,
        announcements: state.announcements,
        savedProjectIds: state.savedProjectIds,
        shortlistedFreelancerIds: state.shortlistedFreelancerIds,
        settings: state.settings,
      }),
    }
  )
);
