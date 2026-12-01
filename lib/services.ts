export type ServiceCategory =
  | "consultation"
  | "legal_review"
  | "legal_drafting";

export type LegalService = {
  id: string;
  category: ServiceCategory;
  title: string;
  slug: string;
  shortDescription: string | null;
  fullDescription: string | null;
  pricingType: "fixed" | "starting_from" | "quote_on_request";
  basePrice: string | null;
  currency: "SAR";
  executionMethod: string | null;
  location: string | null;
  deliverables: string | null;
  durationLabel: string | null;
  scopeLimit: string | null;
  includes: string[];
  excludes: string[];
  notes: string | null;
  requiresAppointment: boolean;
  allowsAttachments: boolean;
  allowsOnlinePayment: boolean;
  ctaLabel: string | null;
  options: Array<{
    id: string;
    label: string;
    durationMinutes: number | null;
    price: string;
    currency: "SAR";
  }>;
};

export type ServicesResponse = {
  data: LegalService[];
};
