"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Menu,
  X,
  Star,
  Check,
  ArrowRight,
  Zap,
  Clock,
  Users,
  MessageCircle,
  Shield,
  Rocket,
  Target,
  BarChart3,
  Headphones,
  CreditCard,
  Calendar,
  UserCheck,
  TrendingUp,
  Phone,
  Mail,
  MapPin,
} from "lucide-react"

export default function NexaLandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    whatsapp: "",
  })
  const [isFormSubmitted, setIsFormSubmitted] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsFormSubmitted(true)
    setTimeout(() => setIsFormSubmitted(false), 3000)
  }

  const whatsappMessage = encodeURIComponent("Quero uma demo da NEXA")
  const whatsappUrl = `https://wa.me/5511999999999?text=${whatsappMessage}`

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-nexa-bg">
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isHeaderScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img src="/nexa-logo-new.png" alt="NEXA" className="h-8 w-auto" />
            </div>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a
                href="#inicio"
                className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
              >
                Início
              </a>
              <a
                href="#solucoes"
                className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
              >
                Soluções
              </a>
              <a
                href="#como-funciona"
                className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
              >
                Como Funciona
              </a>
              <a
                href="#resultados"
                className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
              >
                Resultados
              </a>
              <a
                href="#faq"
                className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
              >
                FAQ
              </a>
              <a
                href="#contato"
                className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
              >
                Contato
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <Button
                className="hidden lg:inline-flex bg-nexa-blue hover:bg-nexa-blue/90 text-white font-bold tracking-wide"
                onClick={() => window.open(whatsappUrl, "_blank")}
              >
                Fale com um Especialista
              </Button>

              {/* Mobile Menu Button */}
              <button
                className={`lg:hidden ${isHeaderScrolled ? "text-nexa-dark" : "text-white"}`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
              <nav className="flex flex-col space-y-4 mt-4">
                <a
                  href="#inicio"
                  className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Início
                </a>
                <a
                  href="#solucoes"
                  className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Soluções
                </a>
                <a
                  href="#como-funciona"
                  className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Como Funciona
                </a>
                <a
                  href="#resultados"
                  className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Resultados
                </a>
                <a
                  href="#faq"
                  className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  FAQ
                </a>
                <a
                  href="#contato"
                  className={`${isHeaderScrolled ? "text-nexa-dark" : "text-white"} hover:text-nexa-blue transition-colors`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contato
                </a>
                <Button
                  className="bg-nexa-blue hover:bg-nexa-blue/90 text-white font-bold tracking-wide w-full"
                  onClick={() => {
                    window.open(whatsappUrl, "_blank")
                    setIsMenuOpen(false)
                  }}
                >
                  Fale com um Especialista
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="inicio"
        className="pt-20 pb-16 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-slate-900/50"></div>
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.15),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(59,130,246,0.08)_49%,rgba(59,130,246,0.08)_51%,transparent_52%)] bg-[length:20px_20px]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              O conhecimento da sua empresa, na velocidade da IA
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
              Automatize atendimento, acelere fluxos internos e aumente resultados com agentes de IA treinados no seu
              negócio.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2 text-sm font-medium">
                <Clock className="w-4 h-4 mr-2" />
                Implantação em dias
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2 text-sm font-medium">
                <Headphones className="w-4 h-4 mr-2" />
                Atendimento 24/7
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2 text-sm font-medium">
                <Target className="w-4 h-4 mr-2" />
                Integra com seu CRM
              </Badge>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="bg-white text-nexa-blue hover:bg-white/90 font-bold tracking-wide px-8 py-4 text-lg glow-effect"
                onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Zap className="w-5 h-5 mr-2" />
                Testar Agora
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-nexa-blue font-bold tracking-wide px-8 py-4 text-lg bg-transparent"
                onClick={() => document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })}
              >
                Ver Demonstração
              </Button>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white font-medium">WhatsApp Business</span>
                </div>
                <Badge className="bg-green-500 text-white text-xs">{"< 1 min de resposta"}</Badge>
              </div>
              <div className="text-left space-y-2">
                <div className="bg-white/20 rounded-lg p-3 text-white text-sm">
                  Olá! Como posso ajudar com seu pedido?
                </div>
                <div className="bg-nexa-blue rounded-lg p-3 text-white text-sm ml-8">
                  Preciso do status do meu pedido #1234
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-white text-sm">
                  Seu pedido foi enviado hoje e chegará amanhã às 14h. Quer o código de rastreamento?
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <p className="text-center text-nexa-gray mb-8 text-lg">
            Tecnologia preparada para empresas de todos os portes
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="w-32 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-400 font-medium">Logo {i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solucoes" className="py-20 bg-nexa-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-nexa-dark mb-6">
              Soluções para acelerar seu negócio com IA
            </h2>
            <p className="text-xl text-nexa-gray max-w-3xl mx-auto">
              Do diagnóstico à evolução contínua — tecnologia de ponta, simples de usar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Target className="w-8 h-8 text-nexa-blue" />,
                title: "Consultoria Estratégica com IA",
                description:
                  "Estratégia e Inteligência Artificial sob medida para sua realidade, transformando desafios em oportunidades exponenciais.",
              },
              {
                icon: <Rocket className="w-8 h-8 text-nexa-blue" />,
                title: "Agentes de IA Personalizados",
                description:
                  "Automatize processos, otimize o atendimento e impulsione a eficiência com Agentes de IA desenvolvidos para o seu negócio.",
              },
              {
                icon: <TrendingUp className="w-8 h-8 text-nexa-blue" />,
                title: "Inovação Contínua e Resultados",
                description:
                  "Mais que um projeto, uma parceria para crescimento sustentável e inovação que não para de evoluir com você.",
              },
              {
                icon: <Zap className="w-8 h-8 text-nexa-blue" />,
                title: "Tecnologia de Ponta, Simples de Usar",
                description:
                  "Acessibilizamos o que há de mais moderno em IA, com foco total na usabilidade e na geração de resultados rápidos.",
              },
              {
                icon: <Shield className="w-8 h-8 text-nexa-blue" />,
                title: "Soluções Sob Medida",
                description:
                  "Cada negócio é único. Desenvolvemos ou adaptamos soluções de IA específicas para suas necessidades, com transparência.",
              },
              {
                icon: <Users className="w-8 h-8 text-nexa-blue" />,
                title: "Parceria Estratégica",
                description:
                  "Somos seus parceiros na jornada de inovação: diagnóstico, implementação e evolução contínua.",
              },
            ].map((solution, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-nexa-blue/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-nexa-blue/20 transition-colors">
                    {solution.icon}
                  </div>
                  <h3 className="text-xl font-bold text-nexa-dark mb-4">{solution.title}</h3>
                  <p className="text-nexa-gray leading-relaxed">{solution.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="como-funciona" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-nexa-dark mb-6">
              Da ideia ao resultado em dias — não meses
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: "1",
                  title: "Diagnóstico Rápido",
                  description: "Entendemos objetivos, fontes de informação e indicadores-chave.",
                  icon: <BarChart3 className="w-6 h-6" />,
                },
                {
                  step: "2",
                  title: "Configuração Acelerada",
                  description: "Conectamos seus dados e definimos fluxos de conversa.",
                  icon: <Zap className="w-6 h-6" />,
                },
                {
                  step: "3",
                  title: "Treinamento Orientado a Resultados",
                  description: "Tom de voz da marca e ajustes finos.",
                  icon: <Target className="w-6 h-6" />,
                },
                {
                  step: "4",
                  title: "Go-Live & Métricas",
                  description: "Monitoramento, otimização contínua e relatórios.",
                  icon: <Rocket className="w-6 h-6" />,
                },
              ].map((step, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-nexa-blue text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {step.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="text-nexa-blue">{step.icon}</div>
                      <h3 className="text-2xl font-bold text-nexa-dark">{step.title}</h3>
                    </div>
                    <p className="text-nexa-gray text-lg">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-nexa-bg rounded-2xl">
              <p className="text-nexa-gray text-center">
                <strong>Integrações típicas:</strong> WhatsApp Business API, CRM, Help Desk, ERP, planilhas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="resultados" className="py-20 bg-nexa-dark text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Impacto em números</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              { metric: "−40%", label: "no tempo médio de atendimento" },
              { metric: "+32%", label: "em conversões de leads" },
              { metric: "24/7", label: "de disponibilidade" },
              { metric: "3-10", label: "dias para implantação" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-nexa-blue-light mb-4">{stat.metric}</div>
                <p className="text-xl text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-white/70 max-w-2xl mx-auto">
            Resultados variam por segmento; apresentamos projeções com base no seu cenário.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-nexa-dark mb-6">Quem já acelerou com a NEXA</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                name: "Ana Pereira",
                role: "Head de E-commerce",
                testimonial: "A NEXA transformou nosso WhatsApp no melhor canal de vendas.",
                avatar: "/professional-woman-diverse.png",
              },
              {
                name: "Marcos Teixeira",
                role: "COO em SaaS",
                testimonial: "Reduzimos o backlog do suporte em duas semanas.",
                avatar: "/professional-man.png",
              },
              {
                name: "Carla Rocha",
                role: "Diretora de Operações",
                testimonial: "Automatizamos cobranças sem perder o toque humano.",
                avatar: "/confident-business-woman.png",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-nexa-gray mb-6 text-lg leading-relaxed">"{testimonial.testimonial}"</p>
                  <div className="flex items-center space-x-4">
                    <img
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <div className="font-bold text-nexa-dark">{testimonial.name}</div>
                      <div className="text-nexa-gray text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Badge className="bg-nexa-blue/10 text-nexa-blue border-nexa-blue/20 px-4 py-2">
              Média de satisfação: 4.9/5
            </Badge>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-nexa-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-nexa-dark mb-6">Casos de uso com ROI rápido</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Headphones className="w-6 h-6" />, title: "Suporte 24/7 e FAQ" },
              { icon: <Target className="w-6 h-6" />, title: "Pré-vendas e qualificação" },
              { icon: <CreditCard className="w-6 h-6" />, title: "Cobranças e follow-ups" },
              { icon: <Calendar className="w-6 h-6" />, title: "Agendamentos" },
              { icon: <UserCheck className="w-6 h-6" />, title: "Onboarding" },
              { icon: <BarChart3 className="w-6 h-6" />, title: "Pesquisas de satisfação" },
            ].map((useCase, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-nexa-blue/10 rounded-lg flex items-center justify-center text-nexa-blue">
                    {useCase.icon}
                  </div>
                  <h3 className="font-bold text-nexa-dark">{useCase.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-nexa-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-nexa-dark mb-6">Perguntas Frequentes</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                question: "Em quanto tempo posso colocar no ar?",
                answer:
                  "De 3 a 10 dias, conforme escopo. Nossa metodologia ágil permite implementação rápida sem comprometer a qualidade. Começamos com um MVP funcional e evoluímos conforme suas necessidades.",
              },
              {
                question: "Preciso de desenvolvedores?",
                answer:
                  "Não. Entregamos pronto, fim-a-fim. Nossa equipe cuida de toda a implementação técnica, configuração e integração. Você só precisa fornecer as informações do seu negócio e aprovar os fluxos.",
              },
              {
                question: "Funciona só no WhatsApp?",
                answer:
                  "Começamos pelo WhatsApp e podemos integrar webchat, e-mail e outros canais. A plataforma é omnichannel, permitindo expandir para Instagram, Telegram, SMS e chat do seu site conforme necessário.",
              },
              {
                question: "Como a IA aprende meu negócio?",
                answer:
                  "Conectamos seus materiais, FAQs, CRM e bases internas; refinamos o tom de voz. Utilizamos técnicas avançadas de processamento de linguagem natural para entender seu contexto específico e treinar respostas personalizadas.",
              },
              {
                question: "Como ficam os dados?",
                answer:
                  "Boas práticas de segurança; exportação de dados disponível. Seguimos LGPD e padrões internacionais de proteção de dados. Seus dados ficam seguros e você mantém total controle sobre eles.",
              },
            ].map((faq, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-all duration-200">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="font-bold text-nexa-dark text-lg pr-4">{faq.question}</h3>
                    <div
                      className={`transform transition-transform duration-200 ${openFaqIndex === index ? "rotate-180" : ""}`}
                    >
                      <svg className="w-5 h-5 text-nexa-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${openFaqIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <div className="px-6 pb-6">
                      <p className="text-nexa-gray leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-nexa-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-pattern opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Pronto para acelerar sua empresa com IA?</h2>
            <p className="text-xl text-white/80 mb-8">
              Solicite uma demonstração e veja em 15 minutos como a NEXA pode ajudar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-nexa-blue-light hover:bg-nexa-blue-light/90 text-white font-bold tracking-wide px-8 py-4 text-lg glow-effect"
                onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}
              >
                Solicitar Demonstração
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-nexa-dark font-bold tracking-wide px-8 py-4 text-lg bg-transparent"
                onClick={() => window.open(whatsappUrl, "_blank")}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Falar no WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contato" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-nexa-dark mb-4">Entre em Contato</h2>
              <p className="text-nexa-gray text-lg">
                Preencha o formulário e nossa equipe entrará em contato em até 2 horas.
              </p>
            </div>

            {isFormSubmitted ? (
              <Card className="border-green-200 bg-green-50">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-700 mb-2">Mensagem Enviada!</h3>
                  <p className="text-green-600">Obrigado pelo interesse. Nossa equipe entrará em contato em breve.</p>
                </CardContent>
              </Card>
            ) : (
              <Card className="shadow-xl border-0">
                <CardContent className="p-8">
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-nexa-dark font-medium mb-2">Nome *</label>
                        <Input
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="border-gray-300 focus:border-nexa-blue focus:ring-nexa-blue"
                        />
                      </div>
                      <div>
                        <label className="block text-nexa-dark font-medium mb-2">E-mail *</label>
                        <Input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="border-gray-300 focus:border-nexa-blue focus:ring-nexa-blue"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-nexa-dark font-medium mb-2">Empresa *</label>
                        <Input
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="border-gray-300 focus:border-nexa-blue focus:ring-nexa-blue"
                        />
                      </div>
                      <div>
                        <label className="block text-nexa-dark font-medium mb-2">WhatsApp *</label>
                        <Input
                          required
                          value={formData.whatsapp}
                          onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                          placeholder="(11) 99999-9999"
                          className="border-gray-300 focus:border-nexa-blue focus:ring-nexa-blue"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-nexa-dark font-medium mb-2">Como podemos ajudar?</label>
                      <Textarea
                        rows={4}
                        placeholder="Conte-nos sobre seu projeto ou necessidade..."
                        className="border-gray-300 focus:border-nexa-blue focus:ring-nexa-blue"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-nexa-blue hover:bg-nexa-blue/90 text-white font-bold py-4 text-lg glow-effect"
                    >
                      <ArrowRight className="w-5 h-5 mr-2" />
                      Solicitar Demonstração
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-nexa-dark text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <img src="/nexa-logo-new.png" alt="NEXA" className="h-8 w-auto mb-4 filter brightness-0 invert" />
              <p className="text-white/70 mb-4">O conhecimento da sua empresa, na velocidade da IA</p>
              <div className="flex space-x-4">
                <a href="#" className="text-white/70 hover:text-white transition-colors">
                  <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                    <span className="text-xs">f</span>
                  </div>
                </a>
                <a href="#" className="text-white/70 hover:text-white transition-colors">
                  <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                    <span className="text-xs">in</span>
                  </div>
                </a>
                <a href="#" className="text-white/70 hover:text-white transition-colors">
                  <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                    <span className="text-xs">tw</span>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">Navegação</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#inicio" className="text-white/70 hover:text-white transition-colors">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#solucoes" className="text-white/70 hover:text-white transition-colors">
                    Soluções
                  </a>
                </li>
                <li>
                  <a href="#como-funciona" className="text-white/70 hover:text-white transition-colors">
                    Como Funciona
                  </a>
                </li>
                <li>
                  <a href="#resultados" className="text-white/70 hover:text-white transition-colors">
                    Resultados
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Suporte</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#faq" className="text-white/70 hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#contato" className="text-white/70 hover:text-white transition-colors">
                    Contato
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/70 hover:text-white transition-colors">
                    Termos
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/70 hover:text-white transition-colors">
                    Privacidade
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-nexa-blue-light" />
                  <span className="text-white/70">contato@nexa.com.br</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-nexa-blue-light" />
                  <span className="text-white/70">(11) 99999-9999</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-nexa-blue-light" />
                  <span className="text-white/70">São Paulo, SP</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center">
            <p className="text-white/70">© 2025 NEXA. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
