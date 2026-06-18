import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito, Noto_Sans_Gujarati, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import { LevelProvider } from "@/components/LevelContext";
import { ThemeProvider } from "@/components/ThemeContext";
import NavBar from "@/components/NavBar";

// Set the theme before first paint to avoid a flash (see Next.js
// "preventing flash before hydration" guide). Falls back to system preference.
const themeScript = `(function(){try{var t=localStorage.getItem("bolo-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-baloo",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
});

const gujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  weight: ["400", "600", "700"],
  variable: "--font-gujarati",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "Bolo English — અંગ્રેજી શીખો / अंग्रेज़ी सीखें",
  description:
    "Learn English step by step with lessons, quizzes and an AI tutor — explained in Gujarati and Hindi.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${baloo.variable} ${nunito.variable} ${gujarati.variable} ${devanagari.variable} antialiased min-h-screen`}
      >
        <ThemeProvider>
          <LanguageProvider>
            <LevelProvider>
              <NavBar />
              <main className="mx-auto max-w-5xl px-4 pb-16 pt-24">{children}</main>
            </LevelProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
