export const SCRS_PRODUCT_NAME = "Smart Citizen Request System";

export const REQUEST_STATUSES = [
  "SUBMITTED",
  "UNDER_REVIEW",
  "ASSIGNED",
  "IN_PROGRESS",
  "RESOLVED",
  "REJECTED",
  "REOPENED"
] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number];
