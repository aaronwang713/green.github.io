import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "旭发欧洲科研基金会｜国际科研与教育发展平台",
  description:
    "旭发欧洲科研基金会致力于连接欧洲科研资源、国际教育规划与专业课程训练，帮助学员建立面向未来的科研素养与全球视野。",
  openGraph: {
    title: "旭发欧洲科研基金会",
    description:
      "连接欧洲科研资源与国际教育课程，打造可信赖的科研素养发展平台。",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
