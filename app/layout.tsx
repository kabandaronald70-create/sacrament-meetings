import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },
  description: "Plan and review sacrament meeting agendas for the bishopric.",
  openGraph: {
    title: "Sacrament Meeting Planner",
    description: "Plan and review sacrament meeting agendas.",
    images: [
      {
        url: "/meeting-illustration.svg", // Assuming you have this in your public folder
        width: 800,
        height: 600,
        alt: "Sacrament Meeting Illustration",
      },
    ],
  },
};

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} flex flex-col min-h-screen bg-slate-50 text-slate-900`}
      >
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
