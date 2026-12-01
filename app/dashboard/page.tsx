import type { Metadata } from "next";
import AdminDashboard from "./AdminDashboard";

export const metadata: Metadata = { title: "لوحة الإدارة | إحكام القانون", robots: { index: false, follow: false } };

export default function AdminDashboardPage() { return <AdminDashboard />; }
