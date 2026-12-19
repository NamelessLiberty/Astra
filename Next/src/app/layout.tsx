import type { Metadata } from "next";
import appConfig from "../../../astra.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:" + appConfig.next.port),
  title: {
    default: "Astra",
    template: "Astra | %s",
  },
  description: "Self hosted email client",
  applicationName: "Astra",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Astra",
    description: "Self hosted email client",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Astra" }],
  },
  twitter: {
    card: "summary",
    title: "Astra",
    description: "Self hosted email client",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
