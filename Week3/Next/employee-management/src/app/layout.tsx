import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppShell } from "@/components/layout/AppShell/AppShell";
import {
  createFallbackAvatar,
  getCachedActiveEmployeeData,
} from "@/lib/supabase/employees";
import "./globals.scss";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Next Employee Management",
    template: "%s | Next Employee Management",
  },
  description:
    "Enterprise Employee Management System for personal profile, attendance, and company policies.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { employee } = await getCachedActiveEmployeeData();

  const topbarUser = {
    fullName: employee?.fullName ?? "Employee",
    designation: employee?.designation ?? "Staff Member",
    avatarUrl:
      employee?.avatarUrl ?? createFallbackAvatar("E", "M", "EMP-1001"),
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <AppShell currentUser={topbarUser}>{children}</AppShell>
      </body>
    </html>
  );
}
