import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pi Bi Visibility",
  description: "Discover, track buyer views, and compare top companies on Pi Bi Visibility. Powered by verified client reviews and real profile view tracking.",
  icons: {
    icon: "/pibi_icon.png",
    shortcut: "/pibi_icon.png",
    apple: "/pibi_icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">{children}</body>
    </html>
  );
}
