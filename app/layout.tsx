import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UX Training Programs",
  description: "UX 101 ve UX 201 icin demo landing page seti.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <div className="shell">{children}</div>
      </body>
    </html>
  );
}
