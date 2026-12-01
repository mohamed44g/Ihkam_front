import axios from "axios";
import { apiClient } from "@/lib/api-client";

export async function adminApi<T>(method: "get" | "post" | "patch", path: string, body?: unknown): Promise<T> {
  try {
    const response = await apiClient.request<{ data: T }>({ method, url: `/admin${path}`, data: body });
    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) window.location.replace(new URL("/login", window.location.origin).toString());
    if (axios.isAxiosError(error) && error.response?.status === 403) window.location.replace(new URL("/profile", window.location.origin).toString());
    const message = axios.isAxiosError<{ message?: string }>(error) ? error.response?.data?.message : null;
    throw new Error(message || "تعذر تنفيذ العملية. حاول مرة أخرى.");
  }
}

export function formatDate(value?: string | null, includeTime = true) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("ar-SA", { dateStyle: "medium", ...(includeTime ? { timeStyle: "short" as const } : {}) }).format(new Date(value));
}

export const statusLabel: Record<string, string> = { draft: "مسودة", submitted: "جديد", awaiting_requirements: "بانتظار المتطلبات", quoted: "تم التسعير", awaiting_payment: "بانتظار الدفع", paid: "مدفوع", scheduled: "مجدول", in_progress: "قيد التنفيذ", completed: "مكتمل", cancelled: "ملغي", rejected: "مرفوض", refunded: "مسترد", unpaid: "غير مدفوع", pending: "قيد الانتظار", failed: "فشل", partially_refunded: "استرداد جزئي", confirmed: "مؤكد", rescheduled: "أعيدت الجدولة", no_show: "لم يحضر", clean: "آمن", quarantined: "معزول", deleted: "محذوف" };
