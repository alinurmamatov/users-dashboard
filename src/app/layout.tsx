import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Users Dashboard",
  description: "A focused users operations dashboard powered by DummyJSON."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
