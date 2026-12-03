import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HashCompat from "@/components/HashCompat";
import QueryProvider from "@/components/QueryProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Md Mohsin Hossain — Full-Stack Developer",
  description:
    "Md. Mohsin Hossain — Full-Stack Developer building intuitive, reliable and scalable web applications with React, Next.js, TypeScript, Node.js and PostgreSQL.",
  icons: { icon: "data:," },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
};

// Theme is derived from the OS preference on every load (source §3.2);
// there is NO localStorage persistence. The toggle flips the `dark`
// class on <html> for the current page view.
const THEME_INIT_SCRIPT = `(function(){try{var d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.classList.add(d);}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        <QueryProvider>
          <Header />
          <HashCompat />
          {children}
          <div className="wrap">
            <hr className="divider" />
          </div>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
