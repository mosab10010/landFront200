export enum PermitStatus {
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
  EDIT_REQUESTED = "EDIT_REQUESTED",
}

export enum PermitType {
  BUILDING = "BUILDING",
  AGRICULTURAL = "AGRICULTURAL",
  COMMERCIAL_EVENT = "COMMERCIAL_EVENT",
  OTHER = "OTHER",
}

export interface Permit {
  id: number;
  applicantName: string;
  nationalIdOrCr: string;
  permitType: PermitType;
  purpose: string;
  area: number;
  locationDetails: string;
  startDate: string;
  endDate: string;
  contactNumber: string;
  email: string;
  status: PermitStatus;
  adminComment?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PermitDTO {
  applicantName: string;
  nationalIdOrCr: string;
  permitType: PermitType;
  purpose: string;
  area: number;
  locationDetails: string;
  startDate: string;
  endDate: string;
  contactNumber: string;
  email: string;
}
