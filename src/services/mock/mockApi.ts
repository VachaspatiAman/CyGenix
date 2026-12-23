import { useCygenixStore } from "@/store/useCygenixStore";
import type {
  AdminAnalyticsApiContract,
  BusinessApiContract,
  ContractApiContract,
  FreelancerApiContract,
  MessagingApiContract,
  ProjectApiContract,
  ProposalApiContract,
  WalletApiContract,
  WithdrawalApiContract,
} from "@/services/api/contracts";

export const mockBusinessService: BusinessApiContract = {
  async list() {
    return { data: useCygenixStore.getState().businesses };
  },
  async getById(id) {
    return { data: useCygenixStore.getState().businesses.find((b) => b.id === id) ?? null };
  },
  async update(id, patch) {
    useCygenixStore.getState().updateBusinessProfile(id, patch);
    const updated = useCygenixStore.getState().businesses.find((b) => b.id === id)!;
    return { data: updated };
  },
};

export const mockFreelancerService: FreelancerApiContract = {
  async list() {
    return { data: useCygenixStore.getState().freelancers };
  },
  async getById(id) {
    return { data: useCygenixStore.getState().freelancers.find((f) => f.id === id) ?? null };
  },
  async update(id, patch) {
    useCygenixStore.getState().updateFreelancerProfile(id, patch);
    const updated = useCygenixStore.getState().freelancers.find((f) => f.id === id)!;
    return { data: updated };
  },
};

export const mockProjectService: ProjectApiContract = {
  async list() {
    return { data: useCygenixStore.getState().projects };
  },
  async getById(id) {
    return { data: useCygenixStore.getState().projects.find((p) => p.id === id) ?? null };
  },
  async create(payload) {
    const biz = useCygenixStore.getState().getActiveBusiness();
    const res = useCygenixStore.getState().createProject({
      businessId: biz.id,
      businessName: biz.companyName,
      businessAvatar: biz.avatar,
      businessVerified: biz.verification === "verified",
      title: payload.title ?? "Untitled Requirement",
      category: payload.category ?? "Development",
      subcategory: payload.subcategory ?? "Website Development",
      type: payload.type ?? "project",
      description: payload.description ?? "",
      scope: payload.scope ?? [],
      skills: payload.skills ?? [],
      budgetCredits: payload.budgetCredits ?? 100,
      deadline: payload.deadline ?? new Date().toISOString(),
      timelineLabel: payload.timelineLabel ?? "14 Days",
      city: payload.city ?? biz.city,
      status: payload.status ?? "open",
    });
    return { data: useCygenixStore.getState().projects.find((p) => p.id === res.id)! };
  },
};

export const mockProposalService: ProposalApiContract = {
  async list() {
    return { data: useCygenixStore.getState().proposals };
  },
  async submit(payload) {
    const fl = useCygenixStore.getState().getActiveFreelancer();
    const res = useCygenixStore.getState().submitProposal({
      projectId: payload.projectId ?? "",
      freelancerId: payload.freelancerId ?? fl.id,
      proposedCredits: payload.proposedCredits ?? 100,
      deliveryDays: payload.deliveryDays ?? 7,
      coverLetter: payload.coverLetter ?? "",
      approach: payload.approach ?? "",
    });
    return { data: useCygenixStore.getState().proposals.find((p) => p.id === res.id)! };
  },
};

export const mockContractService: ContractApiContract = {
  async list() {
    return { data: useCygenixStore.getState().contracts };
  },
  async getById(id) {
    return { data: useCygenixStore.getState().contracts.find((c) => c.id === id) ?? null };
  },
};

export const mockWalletService: WalletApiContract = {
  async purchaseCredits(businessId, credits, label) {
    const res = useCygenixStore.getState().purchaseCredits(businessId, credits, label);
    return { data: useCygenixStore.getState().transactions.find((t) => t.id === res.id)! };
  },
  async listTransactions(userId) {
    const txns = useCygenixStore.getState().transactions;
    return { data: userId ? txns.filter((t) => t.userId === userId) : txns };
  },
};

export const mockWithdrawalService: WithdrawalApiContract = {
  async list() {
    return { data: useCygenixStore.getState().withdrawals };
  },
  async request(payload) {
    const res = useCygenixStore.getState().requestWithdrawal(
      payload.freelancerId,
      payload.credits,
      payload.method,
      payload.destination
    );
    return { data: useCygenixStore.getState().withdrawals.find((w) => w.id === res.id)! };
  },
};

export const mockMessagingService: MessagingApiContract = {
  async listConversations() {
    return { data: useCygenixStore.getState().conversations };
  },
  async listNotifications(role) {
    return {
      data: useCygenixStore
        .getState()
        .notifications.filter((n) => n.userRole === role || n.userRole === "ALL"),
    };
  },
};

export const mockAdminAnalyticsService: AdminAnalyticsApiContract = {
  async getOverview() {
    const s = useCygenixStore.getState();
    return {
      data: {
        totalPurchased: s.businesses.reduce((acc, b) => acc + b.purchasedCredits, 0),
        totalSpent: s.businesses.reduce((acc, b) => acc + b.spentCredits, 0),
        totalEarned: s.freelancers.reduce((acc, f) => acc + f.lifetimeEarnings, 0),
        totalWithdrawn: s.freelancers.reduce((acc, f) => acc + f.withdrawnCredits, 0),
        pendingWithdrawals: s.withdrawals.filter((w) => w.status === "pending").length,
      },
    };
  },
  async listReviews() {
    return { data: useCygenixStore.getState().reviews };
  },
  async listTickets() {
    return { data: useCygenixStore.getState().tickets };
  },
};
