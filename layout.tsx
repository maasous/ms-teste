import type { Metadata } from "next";
import "./globals.css";
import { DataProvider } from "@/lib/data-context";
import NavBar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "Encantada Magia · Gestão de Pedidos",
  description: "Sistema de CRM e controle de pedidos para atacado de pelúcias",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-neutral-50 font-sans">
        <DataProvider>
          <NavBar />
          <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6">
            {children}
          </main>
        </DataProvider>
      </body>
    </html>
  );
}
