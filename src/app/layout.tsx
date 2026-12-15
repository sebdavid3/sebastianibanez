import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sebdavid.dev"),
  title: "Sebastian Ibañez | Software Engineer, Backend & Full-Stack",
  description:
    "Portfolio of Sebastian Ibañez, a full-stack software engineer who builds products end to end with Java, TypeScript and Python.",
  openGraph: {
    title: "Sebastian Ibañez, Software Engineer",
    description: "Products built end to end with Java, TypeScript and Python.",
    url: "/",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
