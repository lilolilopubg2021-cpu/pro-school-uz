import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { AppProvider } from "@/lib/app-context";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "cyrillic-ext"] });

export const metadata: Metadata = {
  title: "Pro School — O'quv markazi | Dvorets, Toshkent",
  description: "Ingliz tili, Matematika, Arab tili, Pochemuchka, Kimyo, Biologiya va Fizika kurslari. Qorasuv ko'chasi, 4A, 3-qavat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background antialiased", jakarta.className)}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <AppProvider>
            <Navbar />
            {children}
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}