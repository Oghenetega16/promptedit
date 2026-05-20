import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PromptEdit | Redesign",
  description: "The ultimate AI marketplace for video creators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${plusJakarta.variable}`}>
      {/* Add suppressHydrationWarning here */}
      <body 
        suppressHydrationWarning 
        className="font-sans bg-zinc-950 text-zinc-50 antialiased selection:bg-cyan-500/30"
      >
        {children}
      </body>
    </html>
  );
}