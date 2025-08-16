import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "NEXA — IA para WhatsApp e Automação de Processos",
  description:
    "Integre IA ao seu negócio com a NEXA. Agentes para WhatsApp, consultoria e automação de processos. Resultados rápidos, atendimento 24/7 e integração com seu CRM.",
  generator: "v0.app",
  openGraph: {
    title: "NEXA — IA para WhatsApp e Automação de Processos",
    description:
      "Integre IA ao seu negócio com a NEXA. Agentes para WhatsApp, consultoria e automação de processos. Resultados rápidos, atendimento 24/7 e integração com seu CRM.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXA — IA para WhatsApp e Automação de Processos",
    description:
      "Integre IA ao seu negócio com a NEXA. Agentes para WhatsApp, consultoria e automação de processos. Resultados rápidos, atendimento 24/7 e integração com seu CRM.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "NEXA",
              description: "IA para WhatsApp e Automação de Processos",
              url: "https://nexa.com.br",
              logo: "https://nexa.com.br/logo.png",
            }),
          }}
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
