import type { Metadata } from "next";
import { Roboto, Inter } from "next/font/google";
import "./globals.css";
import type { ReactElement, ReactNode } from "react";
import { Toaster } from "sonner";

import ClientLayout from "@/components/ClientLayout";
import AuthProvider from "@/components/providers/AuthProvider";
import { ReduxProvider } from "@/components/providers/ReduxProvider";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alumni Association | ICE, RU",
  description: "Alumni Association of ICE, RU",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>): ReactElement {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${inter.variable} antialiased`}>
        <ReduxProvider>
          <AuthProvider>
            <ClientLayout>{children}</ClientLayout>
          </AuthProvider>
        </ReduxProvider>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
