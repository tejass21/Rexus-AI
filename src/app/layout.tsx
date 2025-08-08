import type { Metadata } from "next";
import { Lora } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import ToasterwithTheme from "@/components/ui/ToasterwithTheme";
import Navbar from "@/components/Navbar";
import ScrollToTop from "@/components/ui/ScrollToTop";

const font = Lora({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rexus AI - AI-Powered Document Research Generator",
  description: "Generate comprehensive research documents instantly with the power of AI. Perfect for students, researchers, and professionals.✨🔖",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={font.className}>
        <ThemeProvider 
          attribute="class" 
          defaultTheme="system" 
          enableSystem 
          disableTransitionOnChange
          suppressHydrationWarning
        >
          <Navbar />
          {children}
          <ToasterwithTheme />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
