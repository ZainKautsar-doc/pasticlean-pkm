import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "PastiClean",
  description: "Platform pelaporan sampah berbasis komunitas",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
