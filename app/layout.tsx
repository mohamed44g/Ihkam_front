import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "رُكن للمحاماة والاستشارات القانونية",
  description:
    "خبرة قانونية راسخة، رؤية واضحة، ودفاع يصنع الفارق. خدمات قانونية للأفراد والمؤسسات.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
