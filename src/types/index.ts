export type UserRole = "BUSINESS" | "FREELANCER" | "SUPER_ADMIN";

export type AccountStatus = "active" | "pending" | "suspended";
export type VerificationStatus = "verified" | "in_review" | "unverified" | "manual_review";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  status: AccountStatus;
  verification: VerificationStatus;
  avatar?: string;
  city: string;
  phone: string;
  createdAt: string;
  password?: string;
}

export interface BusinessProfile {
  id: string;
  userId: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  industry: string;
  size: string;
  city: string;
  state: string;
  gstin: string;
  website: string;
  description: string;
  avatar?: string;
  verification: VerificationStatus;
  status: AccountStatus;
  rating: number;
  reviewCount: number;
  availableCredits: number;
  reservedCredits: number;
  spentCredits: number;
  refundedCredits: number;
  purchasedCredits: number;
  activeProjects: number;
  completedProjects: number;
  createdAt: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  summary: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface PortfolioItem {
  id: string;
  freelancerId: string;
  title: string;
  category: string;
  client: string;
  summary: string;
  outcome: string;
  skills: string[];
  image: string;
  verified: boolean;
  creditsEarned: number;
  completedDate: string;
}

export interface FreelancerProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  title: string;
  bio: string;
  city: string;
  state: string;
  avatar?: string;
  skills: string[];
  interests: string[];
  hourlyRateCredits: number;
  availabilityHoursPerWeek: number;
  availabilityStatus: "available" | "limited" | "booked";
  skillLevel: "Level 1 · Starter" | "Level 2 · Intermediate" | "Level 3 · Expert";
  profileCompletion: number;
  verificationStagesDone: number;
  verification: VerificationStatus;
  status: AccountStatus;
  rating: number;
  reviewCount: number;
  completedJobs: number;
  availableEarnings: number;
  pendingEarnings: number;
  reservedWithdrawalCredits: number;
  withdrawnCredits: number;
  rejectedWithdrawalCredits: number;
  lifetimeEarnings: number;
  upiId: string;
  bankLabel: string;
  bankLast4: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: string[];
  createdAt: string;
}

export type EngagementType = "instant" | "project" | "contract";
export type ProjectStatus =
  | "draft"
  | "open"
  | "in_progress"
  | "in_review"
  | "completed"
  | "cancelled";

export interface Project {
  id: string;
  code: string;
  businessId: string;
  businessName: string;
  businessAvatar?: string;
  businessVerified: boolean;
  title: string;
  category: string;
  subcategory: string;
  type: EngagementType;
  description: string;
  scope: string[];
  skills: string[];
  budgetCredits: number;
  deadline: string;
  timelineLabel: string;
  city: string;
  status: ProjectStatus;
  proposalCount: number;
  createdAt: string;
  updatedAt: string;
  image?: string;
  shortlistedFreelancerIds?: string[];
}

export type ProposalStatus = "pending" | "shortlisted" | "accepted" | "rejected" | "withdrawn";

export interface Proposal {
  id: string;
  projectId: string;
  projectTitle: string;
  businessId: string;
  businessName: string;
  freelancerId: string;
  freelancerName: string;
  freelancerTitle: string;
  freelancerAvatar?: string;
  freelancerRating: number;
  proposedCredits: number;
  deliveryDays: number;
  coverLetter: string;
  approach: string;
  status: ProposalStatus;
  createdAt: string;
}

export type ContractStatus = "active" | "in_review" | "revision_requested" | "completed" | "disputed" | "cancelled";

export interface Milestone {
  id: string;
  title: string;
  credits: number;
  dueDate: string;
  status: "pending" | "in_progress" | "submitted" | "approved" | "revision_requested";
  deliverableNote?: string;
  submittedAt?: string;
}

export interface Contract {
  id: string;
  code: string;
  projectId: string;
  projectTitle: string;
  businessId: string;
  businessName: string;
  freelancerId: string;
  freelancerName: string;
  freelancerAvatar?: string;
  totalCredits: number;
  escrowCredits: number;
  releasedCredits: number;
  progress: number;
  status: ContractStatus;
  startDate: string;
  deadline: string;
  milestones: Milestone[];
  image?: string;
}

export type TransactionType =
  | "purchase"
  | "reserve"
  | "spend"
  | "earn"
  | "refund"
  | "withdrawal"
  | "withdrawal_reserve"
  | "withdrawal_refund"
  | "platform_fee";

export type TransactionStatus = "completed" | "pending" | "reserved" | "refunded" | "failed";

export interface CreditTransaction {
  id: string;
  userId: string;
  userName: string;
  role: UserRole;
  type: TransactionType;
  amount: number; // positive credit inflow or negative outflow for display
  direction: "in" | "out";
  description: string;
  status: TransactionStatus;
  projectId?: string;
  projectCode?: string;
  date: string;
}

export type WithdrawalStatus = "pending" | "approved" | "settled" | "rejected";

export interface WithdrawalRequest {
  id: string;
  reference: string;
  freelancerId: string;
  freelancerName: string;
  freelancerEmail: string;
  credits: number;
  inrAmount: number;
  method: "bank" | "upi";
  destination: string;
  status: WithdrawalStatus;
  requestedAt: string;
  processedAt?: string;
  adminNote?: string;
}

export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  bonusCredits: number;
  priceInr: number;
  description: string;
  popular?: boolean;
  active: boolean;
}

export interface SolutionTemplate {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  creatorId: string;
  creatorName: string;
  creatorAvatar?: string;
  summary: string;
  deliverables: string[];
  credits: number;
  turnaroundDays: number;
  deployments: number;
  rating: number;
  image: string;
  featured?: boolean;
  status: "published" | "draft" | "paused";
  monthlyEarnings: number;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  subcategories: string[];
  templateCount: number;
  contributorCount: number;
}

export interface MessageItem {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  body: string;
  sentAt: string;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  businessId: string;
  businessName: string;
  businessAvatar?: string;
  freelancerId: string;
  freelancerName: string;
  freelancerAvatar?: string;
  projectTitle: string;
  unreadForBusiness: number;
  unreadForFreelancer: number;
  updatedAt: string;
  messages: MessageItem[];
}

export interface NotificationItem {
  id: string;
  userRole: UserRole | "ALL";
  title: string;
  body: string;
  type: "project" | "proposal" | "wallet" | "verification" | "system" | "message";
  read: boolean;
  createdAt: string;
  href?: string;
}

export interface ReviewItem {
  id: string;
  projectId: string;
  projectTitle: string;
  businessId: string;
  businessName: string;
  freelancerId: string;
  freelancerName: string;
  freelancerAvatar?: string;
  rating: number;
  comment: string;
  reply?: string;
  createdAt: string;
}

export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export interface SupportTicket {
  id: string;
  code: string;
  type: "dispute" | "support";
  subject: string;
  description: string;
  raisedById: string;
  raisedByName: string;
  raisedByRole: UserRole;
  relatedProjectCode?: string;
  priority: "low" | "medium" | "high";
  status: TicketStatus;
  createdAt: string;
  resolutionNote?: string;
}

export interface AuditLog {
  id: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  target: string;
  category: "auth" | "wallet" | "withdrawal" | "verification" | "project" | "settings" | "dispute";
  createdAt: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  published: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  audience: "ALL" | "BUSINESS" | "FREELANCER";
  status: "active" | "scheduled" | "archived";
  createdAt: string;
}

export interface PlatformSettings {
  creditToInrRate: number;
  platformFeePercent: number;
  minCustomPurchaseCredits: number;
  minWithdrawalCredits: number;
  autoAiScreening: boolean;
  requireBusinessGstForEnterprise: boolean;
  maintenanceMode: boolean;
  supportEmail: string;
  supportPhone: string;
}

export interface DemoSession {
  userId: string;
  role: UserRole;
  name: string;
  email: string;
}

export interface CygenixStateData {
  session: DemoSession | null;
  businesses: BusinessProfile[];
  freelancers: FreelancerProfile[];
  projects: Project[];
  proposals: Proposal[];
  contracts: Contract[];
  transactions: CreditTransaction[];
  withdrawals: WithdrawalRequest[];
  creditPackages: CreditPackage[];
  templates: SolutionTemplate[];
  categories: CategoryItem[];
  skills: string[];
  portfolio: PortfolioItem[];
  conversations: Conversation[];
  notifications: NotificationItem[];
  reviews: ReviewItem[];
  tickets: SupportTicket[];
  auditLogs: AuditLog[];
  faqs: FaqItem[];
  announcements: Announcement[];
  savedProjectIds: string[];
  shortlistedFreelancerIds: string[];
  settings: PlatformSettings;
}
