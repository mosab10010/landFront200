import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, parseISO } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return format(date, "MMM dd, yyyy");
  } catch {
    return dateString;
  }
}

export function formatDateTime(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return format(date, "MMM dd, yyyy HH:mm");
  } catch {
    return dateString;
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case "APPROVED":
      return "bg-green-100 text-green-800 border-green-200";
    case "REJECTED":
      return "bg-red-100 text-red-800 border-red-200";
    case "EDIT_REQUESTED":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "PENDING":
    default:
      return "bg-blue-100 text-blue-800 border-blue-200";
  }
}

export function getPermitTypeLabel(type: string): string {
  switch (type) {
    case "BUILDING":
      return "Building Permit";
    case "AGRICULTURAL":
      return "Agricultural Permit";
    case "COMMERCIAL_EVENT":
      return "Commercial Event Permit";
    case "OTHER":
      return "Other Permit";
    default:
      return type;
  }
}

