import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inkMono = IBM_Plex_Mono({
  variable: "--font-ink-mono",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Catalog",
  description: "Interactive catalog of reusable React components",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inkMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
