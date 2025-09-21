import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ComicCraft - Create Your Own Comic Adventure!",
  description: "AI-powered stories and comics, made just for kids. Safe, fun, and creative comic creation platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700&family=Fredoka:wght@300;400;500;600&family=Nunito:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased font-clean">
        {children}
      </body>
    </html>
  );
}
