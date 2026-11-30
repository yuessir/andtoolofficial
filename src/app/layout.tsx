import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${siteConfig.productName} | 解決商業倒數、VPN 鎖定與遠端機房卡頓`,
  description:
    "專為遠端辦公、跨地顧機與機房連線打造的 AnyDesk 輔助工具。一鍵解除倒數限制、開著 VPN 順暢連線、建立專屬高速直連通道，支援 Windows 與 Mac 雙系統。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body className="antialiased selection:bg-sky-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
