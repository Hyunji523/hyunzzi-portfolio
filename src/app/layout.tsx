import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "이현지 | 백엔드 개발자",
  description:
    "Java/Spring 기반 백엔드 개발자. API Gateway, 모니터링 시스템, RBAC 권한 모델 등 플랫폼 레이어 기능을 설계·구현합니다.",
  keywords: ["백엔드 개발자", "Java", "Spring Boot", "Kubernetes", "이현지"],
  openGraph: {
    title: "이현지 | 백엔드 개발자",
    description: "Java/Spring 기반 백엔드 개발자 포트폴리오",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
