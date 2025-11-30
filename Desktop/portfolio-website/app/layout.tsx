import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Abdelwahed Salah",
  description:
    "Professional portfolio of Abdelwahed Salah. Expert in React.js, Node.js, Express, and MongoDB. Building scalable web applications.",
  keywords:
    "MERN Stack, Web Developer, React, Node.js, MongoDB, Software Engineer, Full Stack Developer",
  generator: "v0.app",
  openGraph: {
    title: "Abdelwahed Salah ",
    description:
      "Professional portfolio showcasing MERN stack expertise and web development projects",
    type: "website", 
    
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/myicon.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body className={`font-sans antialiased`}>{children}</body>
    </html>
  );
}
