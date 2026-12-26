import type { Metadata } from "next";
import "./globals.css";
import "aos/dist/aos.css";
import AosInitializer from "./components/AosInitializer";
import SiteFooter from "./components/SiteFooter";

export const metadata: Metadata = {
  title: "إحكام القانون | Ehkam Law Firm",
  description:
    "إحكام القانون للمحاماة والاستشارات القانونية — خبرة قانونية راسخة، رؤية واضحة، ودفاع يصنع الفارق.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <AosInitializer />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
