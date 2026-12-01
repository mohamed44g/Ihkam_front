export type AdminSectionKey = "overview" | "users" | "services" | "requests" | "appointments" | "payments" | "attachments" | "settings" | "audit";

export type OverviewData = {
  summary: { users: string; activeServices: string; requests: string; openRequests: string; appointments: string; paid: string };
  trend: Array<{ day: string; total: string }>;
  statuses: Array<{ status: string; total: string }>;
  recentRequests: Array<{ requestNumber: string; clientName: string; serviceTitle: string; status: string; createdAt: string }>;
};

export type ManagedUser = { id: string; name: string; email: string; phone: string | null; role: string; isVerified: boolean; isActive: boolean; verifiedAt: string | null; lastLoginAt: string | null; createdAt: string };
export type ServiceOption = { id: string; label: string; durationMinutes: number | null; price: string; isActive: boolean };
export type ManagedService = {
  id: string; category: string; title: string; slug: string; shortDescription: string | null; fullDescription: string | null;
  pricingType: string; basePrice: string | null; currency: string; executionMethod: string | null; location: string | null;
  deliverables: string | null; durationLabel: string | null; scopeLimit: string | null; includes: string[]; excludes: string[];
  notes: string | null; requiresAppointment: boolean; allowsAttachments: boolean; allowsOnlinePayment: boolean;
  ctaLabel: string | null; isActive: boolean; sortOrder: number; options: ServiceOption[];
};
export type ManagedRequest = { id: string; requestNumber: string; clientName: string; clientEmail: string; clientPhone: string; serviceTitle: string; subjectTitle: string; requestStatus: string; paymentStatus: string; totalAmount: string | null; currency: string; adminNotes: string | null; preferredAppointmentAt: string | null; createdAt: string };
export type ManagedAppointment = { id: string; appointmentNumber: string; requestNumber: string; clientName: string; clientPhone: string; appointmentType: string; status: string; startsAt: string; endsAt: string; timezone: string; meetingUrl: string | null; location: string | null; assignedLawyerId: string | null; lawyerName: string | null; internalNotes: string | null };
export type PaymentRecord = { id: string; requestNumber: string; clientName: string; gateway: string; transactionId: string | null; paymentMethod: string | null; amount: string; currency: string; status: string; paidAt: string | null; createdAt: string };
export type AttachmentRecord = { id: string; requestNumber: string; clientName: string; filename: string; mimeType: string; byteSize: string; scanStatus: string; scannedAt: string | null; createdAt: string };
export type SiteSetting = { key: string; value: string; label: string; updatedAt: string };
export type AuditRecord = { id: string; action: string; entityType: string; entityId: string | null; details: Record<string, unknown>; createdAt: string; actorName: string | null; actorEmail: string | null };
