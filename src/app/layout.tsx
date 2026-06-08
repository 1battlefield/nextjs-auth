import type { Metadata } from "next";
// @ts-expect-error next handles CSS imports
import "./globals.css";
 
export const metadata: Metadata = {
  title: "Auth App",
  description: "Next.js OAuth Authentication",
};
 
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}