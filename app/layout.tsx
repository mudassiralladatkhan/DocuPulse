import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocuPulse | Autonomous AI API Documentation & Testing",
  description: "DocuPulse automates OpenAPI/Swagger specifications and integration testing in your CI/CD pipeline using Amazon Bedrock serverless intelligence.",
  keywords: ["API documentation", "Amazon Bedrock", "OpenAPI", "Automated Testing", "CI/CD", "AWS Serverless", "DocuPulse"],
  authors: [{ name: "DocuPulse Engineering", url: "https://docupulse.tech" }],
  openGraph: {
    title: "DocuPulse | Autonomous API Documentation & Testing",
    description: "Autonomous, AI-driven developer tool that automates API specs and integration tests on every git push.",
    url: "https://docupulse.tech",
    siteName: "DocuPulse",
    images: [
      {
        url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "DocuPulse Autonomous API Testing Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 min-h-screen selection:bg-indigo-500 selection:text-white antialiased">
        {children}
      </body>
    </html>
  );
}
