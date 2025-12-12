import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Remote App",
  description: "Remote Application",
};

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex h-screen w-screen bg-gray-50 overflow-hidden">
          {/* Sidebar */}
          <Sidebar />

          <div className="flex flex-col flex-1 h-full overflow-hidden">
            {/* Navbar */}
            <Navbar />

            {/* Main Content */}
            <main className="flex-1 overflow-auto p-8">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
