import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contract Clause Risk Scanner",
  description: "Scan contracts for high-risk clauses. Identify unlimited liability, auto-renewal, and indemnification terms instantly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d773039a-ba21-4052-9a68-d72329251c88"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
