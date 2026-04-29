import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { SimulationProvider } from "@/lib/simulation/SimulationProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Titan Mission Control",
  description:
    "Titan Automation — Mission Control. A futuristic command center for the AI agent ecosystem powering local service business growth.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="font-sans text-slate-100 antialiased">
        <SimulationProvider>
          <div className="relative min-h-screen">
            {/* Background ambience */}
            <div
              aria-hidden
              className="pointer-events-none fixed inset-0 bg-tech-grid opacity-[0.35]"
            />
            <div
              aria-hidden
              className="pointer-events-none fixed inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(34,211,238,0.1), transparent 70%)",
              }}
            />

            <div className="relative z-10 flex min-h-screen">
              <Sidebar />
              <div className="flex min-h-screen flex-1 flex-col lg:pl-64">
                <TopBar />
                <main className="flex-1 px-4 pb-10 pt-4 sm:px-6 lg:px-8">
                  {children}
                </main>
              </div>
            </div>
          </div>
        </SimulationProvider>
      </body>
    </html>
  );
}
