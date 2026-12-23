import type {
  BusinessProfile,
  Contract,
  Conversation,
  CreditTransaction,
  FreelancerProfile,
  NotificationItem,
  Project,
  Proposal,
  ReviewItem,
  SupportTicket,
  UserRole,
  WithdrawalRequest,
} from "@/types";

export interface ApiPagination {
  page: number;
  pageSize: number;
  total: number;
}

export interface ApiSuccess<T> {
  data: T;
  pagination?: ApiPagination;
}

export interface ApiError {
  error: {
    code: string;
    message: string;
    fields?: Record<string, string>;
  };
}

export interface AuthApiContract {
  login(email: string, password: string): Promise<ApiSuccess<{ userId: string; role: UserRole; name: string; email: string }>>;
  logout(): Promise<ApiSuccess<{ ok: boolean }>>;
  registerBusiness(payload: Partial<BusinessProfile>): Promise<ApiSuccess<BusinessProfile>>;
  registerFreelancer(payload: Partial<FreelancerProfile>): Promise<ApiSuccess<FreelancerProfile>>;
}

export interface BusinessApiContract {
  list(): Promise<ApiSuccess<BusinessProfile[]>>;
  getById(id: string): Promise<ApiSuccess<BusinessProfile | null>>;
  update(id: string, patch: Partial<BusinessProfile>): Promise<ApiSuccess<BusinessProfile>>;
}

export interface FreelancerApiContract {
  list(): Promise<ApiSuccess<FreelancerProfile[]>>;
  getById(id: string): Promise<ApiSuccess<FreelancerProfile | null>>;
  update(id: string, patch: Partial<FreelancerProfile>): Promise<ApiSuccess<FreelancerProfile>>;
}

export interface ProjectApiContract {
  list(): Promise<ApiSuccess<Project[]>>;
  getById(id: string): Promise<ApiSuccess<Project | null>>;
  create(payload: Partial<Project>): Promise<ApiSuccess<Project>>;
}

export interface ProposalApiContract {
  list(): Promise<ApiSuccess<Proposal[]>>;
  submit(payload: Partial<Proposal>): Promise<ApiSuccess<Proposal>>;
}

export interface ContractApiContract {
  list(): Promise<ApiSuccess<Contract[]>>;
  getById(id: string): Promise<ApiSuccess<Contract | null>>;
}

export interface WalletApiContract {
  purchaseCredits(businessId: string, credits: number, label: string): Promise<ApiSuccess<CreditTransaction>>;
  listTransactions(userId?: string): Promise<ApiSuccess<CreditTransaction[]>>;
}

export interface WithdrawalApiContract {
  list(): Promise<ApiSuccess<WithdrawalRequest[]>>;
  request(payload: { freelancerId: string; credits: number; method: "bank" | "upi"; destination: string }): Promise<ApiSuccess<WithdrawalRequest>>;
}

export interface MessagingApiContract {
  listConversations(): Promise<ApiSuccess<Conversation[]>>;
  listNotifications(role: UserRole): Promise<ApiSuccess<NotificationItem[]>>;
}

export interface AdminAnalyticsApiContract {
  getOverview(): Promise<ApiSuccess<{ totalPurchased: number; totalSpent: number; totalEarned: number; totalWithdrawn: number; pendingWithdrawals: number }>>;
  listReviews(): Promise<ApiSuccess<ReviewItem[]>>;
  listTickets(): Promise<ApiSuccess<SupportTicket[]>>;
}
