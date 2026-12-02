export type RequestType =
  | "IMPLEMENTATION"
  | "PILOT_ASSESSMENT"
  | "ASSURANCE_PREVIEW"
  | "ARCHITECTURE_REVIEW";

export type RequestStatus =
  | "NEW"
  | "IN_REVIEW"
  | "PROPOSAL_SENT"
  | "PROMOTED_TO_S14"
  | "RESOLVED";

export type SenderType = "CUSTOMER" | "OPERATOR" | "SYSTEM";

export interface IntakeRequestRecord {
  id: string;
  trackingCode: string;
  requestType: RequestType;
  status: RequestStatus;
  organization: string;
  contactName: string;
  contactEmail: string;
  contactRole: string;
  cloudProviders: string[];
  complianceTargets: string[];
  criticalJourney: string;
  fundedProblem: string;
  targetTimeline: string;
  currentTools: string;
  securityBlockers: string;
  accessToken: string;
  internalNotes: string;
  s14EngagementId: string | null;
  s14SyncStatus: string;
  createdAt: string;
  updatedAt: string;
}

export interface RequestMessageRecord {
  id: string;
  requestId: string;
  senderType: SenderType;
  senderName: string;
  body: string;
  createdAt: string;
}

export interface IntakeMetrics {
  total: number;
  newCount: number;
  inReviewCount: number;
  proposalSentCount: number;
  promotedCount: number;
  resolvedCount: number;
}
