import {
  mockAdminAnalyticsService,
  mockBusinessService,
  mockContractService,
  mockFreelancerService,
  mockMessagingService,
  mockProjectService,
  mockProposalService,
  mockWalletService,
  mockWithdrawalService,
} from "@/services/mock/mockApi";

/**
 * Repository switch ready for future backend API integration.
 * Set NEXT_PUBLIC_API_MODE=http and replace mock implementations with fetch adapters
 * pointing to NEXT_PUBLIC_API_BASE_URL without rewriting UI components.
 */
export const API_MODE = process.env.NEXT_PUBLIC_API_MODE ?? "mock";
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

export const repositories = {
  business: mockBusinessService,
  freelancer: mockFreelancerService,
  project: mockProjectService,
  proposal: mockProposalService,
  contract: mockContractService,
  wallet: mockWalletService,
  withdrawal: mockWithdrawalService,
  messaging: mockMessagingService,
  adminAnalytics: mockAdminAnalyticsService,
};
