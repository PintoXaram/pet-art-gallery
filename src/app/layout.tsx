import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pet Art Gallery | Cultural Art & Space Design",
  description: "A cultural art and space design studio using African art as a narrative tool to define identity, presence, and meaning within spaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
