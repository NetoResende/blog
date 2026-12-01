import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The blog- Esta é um blog com next.js",
  description: "Descrição do meu blog",
};

export default function RootLayout({ children }: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className="dark">
      <body>
        <div>
          {children}
        </div>
      </body>
    </html>
  );
}
