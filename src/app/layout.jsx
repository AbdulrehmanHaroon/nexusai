import React from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../styles/tailwind.css";
import { Toaster } from "sonner";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "NexusAI — Your All-in-One AI Productivity Suite",
  description:
    "NexusAI gives creators, developers, and marketers one platform to generate content, images, code, and more with state-of-the-art AI.",
  icons: {
    icon: [{ url: "/assets/images/favicon.png", type: "image/x-icon" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className={plusJakartaSans.className}>
        {children}

        <Toaster
          position="bottom-right"
          theme="light"
          toastOptions={{
            style: {
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--foreground)",
            },
          }}
        />
      </body>
    </html>
  );
}
