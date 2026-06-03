import LocalFont from "next/font/local";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";

const local = LocalFont({
  src: [
    {
      path: "../../public/fonts/light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/semibold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/extrabold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-local",
});
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Aasif Ali — Full Stack Developer",
  description:
    "Aasif Ali is a Full Stack Developer specializing in React, Next.js, Node.js, and scalable web applications. Available for freelance and full-time opportunities.",
  keywords: ["Full Stack Developer", "React", "Next.js", "Node.js", "Aasif Ali", "Web Developer"],
  openGraph: {
    title: "Aasif Ali — Full Stack Developer",
    description: "Building seamless, scalable, and user-centric digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={local.className}>
      <body>
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
