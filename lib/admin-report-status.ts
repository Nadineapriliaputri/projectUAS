export const ADMIN_REPORT_STATUSES = ["Terverifikasi", "Menunggu Verifikasi"] as const;

export type AdminReportStatus = (typeof ADMIN_REPORT_STATUSES)[number];

/** Normalize legacy and other non-verified states for admin-only display/filtering. */
export function getAdminReportStatus(status: string): AdminReportStatus {
  return status === "Terverifikasi" ? "Terverifikasi" : "Menunggu Verifikasi";
}

export function matchesAdminReportStatus(status: string, filter: "Semua" | AdminReportStatus): boolean {
  return filter === "Semua" || getAdminReportStatus(status) === filter;
}
