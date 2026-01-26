import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import { Toast } from "radix-ui";

export const metadata: Metadata = {
  title: "Photo Feed App",
  description: "Next.js Parallel and Intercepting Routes Demo",
};

export default function RootLayout({
  children,
  modal, // This matches the @modal folder
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        
        <main>{children}</main>
        {modal} 
        
        <div id="modal-root" />
      </body>
    </html>
  );
}