import type { ReactNode } from "react";
import SiteAppearance from "@/components/SiteAppearance";
import "./globals.css";

export default function WebsiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="antialiased font-sans">
        <SiteAppearance>{children}</SiteAppearance>
      </body>
    </html>
  );
}
