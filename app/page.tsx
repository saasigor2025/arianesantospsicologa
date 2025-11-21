"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Brain,
  Heart,
  Target,
  Users,
  Clock,
  Shield,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  ArrowRight,
  Phone,
  Mail,
  Instagram,
  Zap,
  TrendingUp,
  Smile,
  Menu,
  X,
} from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"
import { FloatingShape } from "@/components/floating-shape"
import { ThreeDScene } from "@/components/three-d-scene"

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-md">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            <div className="relative w-[200px] h-[50px] md:w-[240px] md:h-[60px]">
              <Image src="/images/logo.png" alt="Ariane Santos Psicóloga" fill className="object-contain" priority />
            </div>

            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-sm font-medium text-white hover:text-white/80 transition-colors"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("dores")}
                className="text-sm font-medium text-white hover:text-white/80 transition-colors"
              >
                Sintomas
              </button>
              <button
                onClick={() => scrollToSection("abordagem")}
                className="text-sm font-medium text-white hover:text-white/80 transition-colors"
              >
                Abordagem
              </button>
              <button
                onClick={() => scrollToSection("beneficios")}
                className="text-sm font-medium text-white hover:text-white/80 transition-colors"
              >
                Benefícios
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="text-sm font-medium text-white hover:text-white/80 transition-colors"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-sm font-medium text-white hover:text-white/80 transition-colors"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection("contato")}
                className="text-sm font-medium text-white hover:text-white/80 transition-colors"
              >
                Depoimentos
              </button>
              <Button
                onClick={() =>
                  window.open(
                    "https://api.whatsapp.com/send/?phone=5575991247065&text&type=phone_number&app_absent=0",
                    "_blank",
                  )
                }
                size="sm"
                className="bg-white text-primary hover:bg-white/90"
              >
                Agendar <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 py-4 space-y-2 bg-primary/95 backdrop-blur-md rounded-lg border border-white/10 shadow-lg">
              <button
                onClick={() => scrollToSection("inicio")}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors rounded"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("dores")}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors rounded"
              >
                Sintomas
              </button>
              <button
                onClick={() => scrollToSection("abordagem")}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors rounded"
              >
                Abordagem
              </button>
              <button
                onClick={() => scrollToSection("beneficios")}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors rounded"
              >
                Benefícios
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors rounded"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors rounded"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection("contato")}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors rounded"
              >
                Depoimentos
              </button>
              <div className="px-4 pt-2">
                <Button
                  onClick={() =>
                    window.open(
                      "https://api.whatsapp.com/send/?phone=5575991247065&text&type=phone_number&app_absent=0",
                      "_blank",
                    )
                  }
                  size="sm"
                  className="w-full bg-white text-primary hover:bg-white/90"
                >
                  Agendar <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        <div className="absolute inset-0 -z-10">
          <ThreeDScene />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background -z-10" />

        <FloatingShape className="absolute top-20 left-10" delay={0} />
        <FloatingShape className="absolute top-40 right-20" delay={0.5} />
        <FloatingShape className="absolute bottom-40 left-1/4" delay={1} />

        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-5 py-2.5 rounded-full text-sm font-medium backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              Terapia Cognitivo-comportamental
            </div>

            {/* Updated section */}
            <div className="relative space-y-6">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance leading-[1.2] tracking-tight">
                <span className="block">Você sente que a </span>
                <span className="relative inline-block bg-gradient-to-r from-primary via-primary/90 to-primary/80 bg-clip-text text-transparent">
                  ansiedade,
                  <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 rounded-full" />
                </span>{" "}
                a{" "}
                <span className="relative inline-block bg-gradient-to-r from-primary via-primary/90 to-primary/80 bg-clip-text text-transparent">
                  culpa
                  <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 rounded-full" />
                </span>{" "}
                ou o{" "}
                <span className="relative inline-block bg-gradient-to-r from-primary via-primary/90 to-primary/80 bg-clip-text text-transparent">
                  medo
                  <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 rounded-full" />
                </span>
                <span className="block mt-2">estão controlando a sua vida?</span>
              </h1>

              {/* Decorative line */}
              <div className="flex items-center justify-center gap-3 py-4">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/30" />
                <div className="h-1.5 w-1.5 rounded-full bg-primary/50" />
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/30" />
              </div>
            </div>

            <p className="text-lg md:text-xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
              Essa sensação constante de estar 'ligado' demais, de não conseguir desligar, ou de se sentir menor do que
              realmente é — não precisa ser o seu destino.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button
                onClick={() =>
                  window.open(
                    "https://api.whatsapp.com/send/?phone=5575991247065&text&type=phone_number&app_absent=0",
                    "_blank",
                  )
                }
                size="lg"
                className="text-lg px-8 py-6 group"
              >
                Agende uma sessão
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                onClick={() => scrollToSection("abordagem")}
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6"
              >
                Como funciona
              </Button>
            </div>

            <div className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Sigilo profissional
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Atendimento 100% online
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section id="dores" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-muted/30 -z-10" />
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <div className="inline-flex items-center gap-2 bg-destructive/10 text-destructive px-4 py-2 rounded-full text-sm font-medium">
                <Heart className="h-4 w-4" />
                Identificando as dores
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Você pode estar passando por...</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Brain,
                  title: "Pensamentos acelerados",
                  description: "que não param, mesmo nos momentos de paz.",
                },
                {
                  icon: Smile,
                  title: "Sensação de vazio",
                  description: "apesar de tudo, você não se sente realmente bem.",
                },
                {
                  icon: X,
                  title: "Dificuldade para dormir",
                  description: "irritação com facilidade ou culpa recorrente.",
                },
                {
                  icon: Users,
                  title: "Relacionamentos difíceis",
                  description: "que doem mais do que ajudam, porque você evita se expor ou se sente sempre vulnerável.",
                },
                {
                  icon: Zap,
                  title: "Sobrecarga constante",
                  description: "trabalho, família, expectativas externas — e você no meio tentando dar conta.",
                },
                {
                  icon: Target,
                  title: "Perda de foco",
                  description: "dificuldade em manter concentração nas atividades do dia a dia.",
                },
              ].map((item, index) => (
                <Card
                  key={index}
                  className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-l-4 border-l-primary"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="mt-12 p-8 bg-accent/50 border-accent">
              <div className="flex items-start gap-4">
                <Heart className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                <div className="space-y-2">
                  <p className="text-lg leading-relaxed">
                    <span className="font-semibold">Você não está sozinho(a).</span> Mesmo que pareça que todo mundo
                    segue com 'normalidade', existe esse peso que só você vê ou sente. E ele tem impacto: na sua
                    autoestima, no seu rendimento, na sua alegria. A boa notícia?{" "}
                    <span className="font-semibold text-primary">Ele pode mudar.</span>
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section id="abordagem" className="relative py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Target className="h-4 w-4" />
                Como funciona
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">
                Uma abordagem comprovada para transformar pensamentos, emoções e comportamentos
              </h2>
            </div>

            <div className="space-y-8 mb-12">
              <Card className="p-8">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Na terapia cognitivo-comportamental (TCC), trabalhamos juntos para identificar os padrões mentais que
                  alimentam a ansiedade, a culpa, a insegurança. A partir disso, construímos caminhos práticos para que
                  você tenha mais controle e mais leveza.
                </p>
              </Card>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: Brain,
                    title: "Entender",
                    description: "onde estão as ideias que te paralisam ou te diminuem.",
                  },
                  {
                    icon: Sparkles,
                    title: "Questionar",
                    description: "e transformar essas ideias com base na realidade e no que você realmente quer.",
                  },
                  {
                    icon: TrendingUp,
                    title: "Escolher",
                    description:
                      "comportamentos que reafirmem o seu valor e construam resultados concretos no dia a dia.",
                  },
                ].map((item, index) => (
                  <Card
                    key={index}
                    className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <item.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-center mb-8">Etapas do processo</h3>

              {[
                {
                  number: "01",
                  icon: MessageCircle,
                  title: "Primeiro contato",
                  description: "você se abre, eu escuto, identificamos juntos o que está travando.",
                },
                {
                  number: "02",
                  icon: Heart,
                  title: "Construção do vínculo",
                  description: "criamos um espaço seguro, livre de julgamentos, onde você pode se conhecer de verdade.",
                },
                {
                  number: "03",
                  icon: Target,
                  title: "Estratégias e plano de ação",
                  description: "ferramentas práticas de TCC para que você comece a ver mudanças reais.",
                },
                {
                  number: "04",
                  icon: TrendingUp,
                  title: "Autonomia e evolução",
                  description: "você se fortalece, passa a confiar em si, e o progresso vira rotina.",
                },
              ].map((step, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 hover:border-primary">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="text-6xl font-bold text-primary/20">{step.number}</div>
                    </div>
                    <div className="flex-1 flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                        <step.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-xl mb-2">{step.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button onClick={() => scrollToSection("primeiro-passo")} variant="outline" size="lg">
                Saiba como a TCC pode te ajudar
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-muted/30 -z-10" />
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                Resultados
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Os ganhos que você pode conquistar</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {[
                {
                  icon: Brain,
                  title: "Menos ansiedade e preocupações",
                  description: "mais presença e paz no dia a dia.",
                },
                {
                  icon: Heart,
                  title: "Reconexão com sua autoestima",
                  description: "você se vê com outro olhar, mais gentil e realista.",
                },
                {
                  icon: Users,
                  title: "Relacionamentos mais autênticos",
                  description: "comunicação clara, limites saudáveis.",
                },
                {
                  icon: CheckCircle2,
                  title: "Tomada de decisões com segurança",
                  description: "sem paralisar pelo medo ou dúvida.",
                },
                {
                  icon: Target,
                  title: "Vida mais equilibrada",
                  description: "carreira, lazer, descanso — você no centro.",
                },
                {
                  icon: Smile,
                  title: "Mais leveza e bem-estar",
                  description: "reconectar-se com o que traz verdadeira alegria.",
                },
              ].map((benefit, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="p-8 bg-accent/50 border-accent text-center">
              <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
              <p className="text-lg leading-relaxed max-w-3xl mx-auto">
                Muitas vezes, acreditamos que 'sofrer faz parte'. Mas não precisa ser o único caminho.{" "}
                <span className="font-semibold text-primary">A terapia é uma escolha de cuidado consigo mesmo(a)</span>{" "}
                — e isso já é uma vitória.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="relative py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Heart className="h-4 w-4" />
                Conheça
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Sobre mim</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/10 rounded-3xl -z-10" />
                <Image
                  src="/images/psicologa.jpg"
                  alt="Psicóloga"
                  width={500}
                  height={500}
                  className="rounded-2xl shadow-2xl w-full"
                />
              </div>

              <div className="space-y-6">
                <p className="text-lg leading-relaxed">
                  Oi, eu sou <span className="font-semibold">Ariane Santos</span>. Sou psicóloga clínica com
                  especialização em Terapia Cognitivo-comportamental (TCC) e atuo com pessoas que desejam viver com mais
                  leveza, autoconfiança e equilíbrio emocional.
                </p>

                <p className="text-lg leading-relaxed text-muted-foreground">
                  Tenho <span className="font-semibold text-foreground">7 anos de experiência</span> e já auxiliei
                  centenas de pessoas a transformarem padrões de pensamento e a construírem uma relação mais saudável
                  com suas emoções.
                </p>

                <p className="text-lg leading-relaxed text-muted-foreground">
                  Minha abordagem é{" "}
                  <span className="font-semibold text-foreground">acolhedora, ativa e orientada para resultados</span>:
                  você será ouvida, compreendida, e convidada a construir novas formas de pensar, sentir e agir.
                </p>

                <Card className="p-6 bg-accent/50 border-accent">
                  <p className="text-lg leading-relaxed">
                    Se você está cansado(a) de se sentir preso(a) aos mesmos pensamentos e emoções,{" "}
                    <span className="font-semibold text-primary">vamos caminhar juntos</span>.
                  </p>
                </Card>

                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center gap-2 bg-muted px-4 py-2 rounded-full">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span className="font-medium">CRP: 03/16519</span>
                  </div>
                  <div className="flex items-center gap-2 bg-muted px-4 py-2 rounded-full">
                    <Shield className="h-5 w-5 text-primary" />
                    <span className="font-medium">Especialista em TCC</span>
                  </div>
                </div>

                <Button onClick={() => scrollToSection("primeiro-passo")} size="lg" className="w-full md:w-auto">
                  Quero conhecer seu caso
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-muted/30 -z-10" />
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <MessageCircle className="h-4 w-4" />
                Perguntas frequentes
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Dúvidas comuns sobre Terapia Cognitivo-comportamental</h2>
            </div>

            <div className="space-y-6">
              {[
                {
                  question: "O que é TCC?",
                  answer:
                    "É uma abordagem terapêutica que ajuda a identificar e transformar pensamentos, crenças e comportamentos que geram sofrimento. A TCC é baseada em evidências científicas e foca em soluções práticas.",
                },
                {
                  question: "Preciso estar no limite para procurar terapia?",
                  answer:
                    "Não. Quanto antes você iniciar, mais cedo poderá recuperar sua qualidade de vida. A terapia não é apenas para crises, mas também para desenvolvimento pessoal e prevenção.",
                },
                {
                  question: "Online ou presencial — qual a diferença?",
                  answer:
                    "Ambas funcionam. A sessão online oferece a mesma eficácia e flexibilidade, permitindo que você faça terapia de onde estiver mais confortável.",
                },
                {
                  question: "Quanto tempo vai levar?",
                  answer:
                    "Depende de cada pessoa, da frequência e da questão. O importante é dar o primeiro passo. A TCC é geralmente uma terapia mais breve e focada em objetivos.",
                },
                {
                  question: "Como funciona o sigilo profissional?",
                  answer:
                    "Tudo o que é dito nas sessões é confidencial e protegido por lei. Você pode se sentir seguro(a) para compartilhar suas questões mais íntimas.",
                },
              ].map((faq, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300">
                  <details className="group">
                    <summary className="flex items-start justify-between cursor-pointer list-none">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="bg-primary/10 p-2 rounded-lg flex-shrink-0">
                          <MessageCircle className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="font-semibold text-lg">{faq.question}</h3>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                    </summary>
                    <p className="mt-4 ml-14 text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </details>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button onClick={() => scrollToSection("primeiro-passo")} variant="outline" size="lg">
                Ainda com dúvidas? Fale comigo
                <MessageCircle className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="contato" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <FloatingShape delay={0} color="bg-primary/5" />

        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <MessageCircle className="h-16 w-16 text-primary mx-auto" />
              <h2 className="text-4xl md:text-5xl font-bold">Depoimentos</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Veja o que meus pacientes dizem sobre o processo terapêutico
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Testimonial 1 - Adney */}
              <Card className="p-6 space-y-4 bg-card hover:shadow-lg transition-shadow">
                <div className="flex gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-500 text-xl">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Eu estava a ponto de um surto, e a Dra chegou de mansinho, e com toda experiência que tem me tirou do
                  fundo do poço. Hoje vivo em outro campo mental. Profissional de Excelência.
                </p>
                <p className="font-semibold text-primary">Adney</p>
              </Card>

              {/* Testimonial 2 - Licelma */}
              <Card className="p-6 space-y-4 bg-card hover:shadow-lg transition-shadow">
                <div className="flex gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-500 text-xl">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Excelente psicóloga! Escuta atentamente todas as minhas demandas! Me faz pensar nas melhores soluções!
                  Me ajudou muito a enfrentar a pior fase da minha vida e agora também está me ajudando na melhor fase
                  da minha vida!
                </p>
                <p className="font-semibold text-primary">Licelma</p>
              </Card>

              {/* Testimonial 3 - Milanez (NEW) */}
              <Card className="p-6 space-y-4 bg-card hover:shadow-lg transition-shadow">
                <div className="flex gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Sou do Rio de Janeiro e confesso, nunca tive uma Psicóloga tão atenciosa, humana, que faz você olhar
                  para si e encontrar soluções no meio de uma tempestade.
                  <br />
                  <br />
                  Excelente profissional!
                </p>
                <p className="font-semibold text-primary">Milanez</p>
              </Card>

              {/* Testimonial 4 - Cleberton */}
              <Card className="p-6 space-y-4 bg-card hover:shadow-lg transition-shadow">
                <div className="flex gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Excelente profissional, demonstra conhecimento aprofundado e acolhimento ao paciente. Tem me
                  proporcionado uma evolução no que concerne ao autoconhecimento e melhora no controle de distúrbio de
                  ansiedade.
                </p>
                <p className="font-semibold text-primary">Cleberton</p>
              </Card>

              {/* Testimonial 5 - Rosenilde */}
              <Card className="p-6 space-y-4 bg-card hover:shadow-lg transition-shadow">
                <div className="flex gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Atendimento com pontualidade, cordialidade, atenção, respeito. Uma profissional compete e comprometida
                  com a necessidade do paciente, dispensando a este as orientações necessárias ao processo de melhora
                  que o mesmo precisa. 🙏👏👏👏
                </p>
                <p className="font-semibold text-primary">Rosenilde</p>
              </Card>

              {/* Testimonial 6 - Irio */}
              <Card className="p-6 space-y-4 bg-card hover:shadow-lg transition-shadow">
                <div className="flex gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Excelente profissional! Demonstra domínio sobre o conhecimento adquirido, além de passar segurança e
                  tranquilidade ao seu paciente.
                </p>
                <p className="font-semibold text-primary">Irio</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section id="primeiro-passo" className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 -z-10" />
        <FloatingShape className="absolute top-10 right-20" delay={0.3} />

        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2.5 rounded-full text-sm font-medium backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              Terapia Cognitivo-comportamental
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-balance leading-tight">
              Pronto para dar o primeiro passo?
            </h2>

            <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
              Vamos juntos conquistar a leveza e clareza que você merece. A terapia é uma jornada de transformação e
              crescimento.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={() =>
                  window.open(
                    "https://api.whatsapp.com/send/?phone=5575991247065&text&type=phone_number&app_absent=0",
                    "_blank",
                  )
                }
                size="lg"
                className="text-lg px-8 py-6 group"
              >
                <Phone className="mr-2 h-5 w-5" />
                Agendar agora
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                onClick={() =>
                  window.open(
                    "https://api.whatsapp.com/send/?phone=5575991247065&text&type=phone_number&app_absent=0",
                    "_blank",
                  )
                }
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 bg-transparent"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Fale no WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="space-y-4">
                <h3 className="font-bold text-lg">Psicóloga Ariane Santos</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Terapia Cognitivo-comportamental para quem busca mais leveza e clareza.
                </p>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="text-sm">CRP: 03/16519</span>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-lg">Contato</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>(75) 99124-7065</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4 text-primary" />
                    <span>arianesantos.psi@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Instagram className="h-4 w-4 text-primary" />
                    <span>@arianesantos.psi</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-lg">Navegação</h3>
                <div className="space-y-2 text-sm">
                  <button
                    onClick={() => scrollToSection("inicio")}
                    className="block text-muted-foreground hover:text-primary transition-colors"
                  >
                    Início
                  </button>
                  <button
                    onClick={() => scrollToSection("abordagem")}
                    className="block text-muted-foreground hover:text-primary transition-colors"
                  >
                    Como funciona
                  </button>
                  <button
                    onClick={() => scrollToSection("sobre")}
                    className="block text-muted-foreground hover:text-primary transition-colors"
                  >
                    Sobre
                  </button>
                  <button
                    onClick={() => scrollToSection("faq")}
                    className="block text-muted-foreground hover:text-primary transition-colors"
                  >
                    FAQ
                  </button>
                  <button
                    onClick={() => scrollToSection("primeiro-passo")}
                    className="block text-muted-foreground hover:text-primary transition-colors"
                  >
                    Contato
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t text-center text-sm text-muted-foreground">
              <p>
                © {new Date().getFullYear()} Psicóloga Ariane Santos - CRP 03/16519 | Terapia Cognitivo-comportamental
                para quem busca mais leveza e clareza.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Moon icon component
function Moon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
      />
    </svg>
  )
}
