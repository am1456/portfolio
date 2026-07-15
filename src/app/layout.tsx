import type { Metadata } from "next";
import "./globals.css";
import NextTopLoader from "nextjs-toploader"; 

export const metadata: Metadata = {
  title: "Arpan Mandal — Full Stack Developer",
  description: "Portfolio of Arpan Mandal, CSE student at NIT Jamshedpur. Full Stack Web Developer (MERN, Next.js) and DSA enthusiast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
  <html lang="en" className="h-full antialiased">
    <body className="min-h-full flex flex-col">
      <NextTopLoader color="#34d399" showSpinner={false} />
      {children}
    </body>
  </html>
);
}
