import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "I Kadek Arya Adi Wiguna — Full Stack Developer",
  description:
    "Portfolio I Kadek Arya Adi Wiguna, Full Stack Developer yang lebih sering ngobrol sama error message daripada manusia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full">
      <body className="min-h-full flex flex-col bg-cream text-ink font-body">
        {children}
      </body>
    </html>
  );
}
