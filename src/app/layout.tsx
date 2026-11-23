import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { company } from "@/config/company";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl ?? "https://beluga.example"),
  title: { default: company.name, template: `%s | ${company.name}` },
  description:
    "Conheça a Beluga Moldes e Utilidades: moldes para injeção plástica, componentes e aplicações industriais.",
  applicationName: company.name,
  robots: { index: Boolean(company.siteUrl), follow: Boolean(company.siteUrl) },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
};
export const viewport: Viewport = { themeColor: "#123B67" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
