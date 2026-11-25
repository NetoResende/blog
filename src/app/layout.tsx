import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The blog- Esta é um blog com next.js",
  description: "Descrição do meu blog",
};

export default function RootLayout({ children }: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" >
      <body>
        <header>
          <h1>HEADER</h1>
        </header>
        <div className="bg-gray-500">
          {children}
        </div>
        <footer>
          <h1>FOOTER</h1>
        </footer>
      </body>
    </html>
  );
}
