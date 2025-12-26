import type { Metadata } from "next";
import { Inter, Poppins, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://emmanuelsabato.dev"),
  title: {
    default: "Emmanuel Sabato | Full-Stack Engineer & System Designer",
    template: "%s | Emmanuel Sabato",
  },
  description:
    "Full-Stack Engineer & System Designer building scalable web and mobile systems. Specializing in React, Next.js, Node.js, and cloud architecture.",
  keywords: [
    "Full-Stack Engineer",
    "System Designer",
    "Product Builder",
    "React Developer",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Rwanda Developer",
    "Software Engineer",
  ],
  authors: [{ name: "Emmanuel Sabato" }],
  creator: "Emmanuel Sabato",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://emmanuelsabato.dev",
    siteName: "Emmanuel Sabato",
    title: "Emmanuel Sabato | Full-Stack Engineer & System Designer",
    description:
      "Building scalable web and mobile systems using modern technologies.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Emmanuel Sabato - Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emmanuel Sabato | Full-Stack Engineer",
    description:
      "Building scalable web and mobile systems using modern technologies.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
