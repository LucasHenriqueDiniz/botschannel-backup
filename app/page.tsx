import { Metadata } from "next"
import Image from "next/image"
import { CiPlay1 } from "react-icons/ci"
import { PiLifebuoyDuotone, PiMegaphoneSimpleDuotone, PiMoneyDuotone } from "react-icons/pi"
import Button from "components/Button/Button"
import MainCard from "components/Card/Card"
import { ComparePlans, PlansContainer } from "components/Plans/Plans"
import ScrollConversation from "components/ScrollConversation"
import SubTitle from "components/Text/Subtitle"
import Title from "components/Text/Title"
import Timer from "components/Timer"
import Ondulado from "components/Wave/Ondulado"
import Wave from "components/Wave/Wave"
import Placeholder from "../public/apps/placeholder.svg"
import Link from "next/link"

export const metadata: Metadata = {
  metadataBase: new URL("https://www.botschannel.com/"),
  title: "Bots Channel",
  description: "Ajudamos empresas a se comunicarem com seus clientes de forma eficiente e escalável.",
  keywords: [
    "chatbot",
    "customer support",
    "sales",
    "education",
    "resources",
    "company",
    "marketing",
    "solutions",
    "product",
    "chatbot academy",
    "blog",
    "chatbot best practices",
    "api",
    "developers",
    "help center",
    "visual builder",
    "dynamic responses",
    "artificial intelligence",
    "analytics",
    "marketing",
    "customer support",
    "sales",
    "education",
    "about us",
    "partner program",
    "press",
    "careers",
    "livechat incubator",
    "start today for free",
    "get started",
    "facebook",
    "twitter",
    "linkedin",
    "cookies policy",
    "privacy policy",
    "chatbot codeless",
    "free chatbot",
    "chatbot free",
  ],
  twitter: {
    card: "summary_large_image",
    site: "https://www.botschannel.com/",
    creator: "@botschannel",
    title: "Bots Channel - Help customers instantly with Bots Channel",
    description: "Help customers instantly with Bots Channel",
    images: [
      {
        width: 1200,
        height: 630,
        url: "public/metadata/OpenGraph.webp",
      },
    ],
  },
  openGraph: {
    url: "https://www.botschannel.com/",
    title: "Bots Channel - Ajude seus clientes instantaneamente com Bots Channel",
    images: [
      {
        width: 1200,
        height: 630,
        url: "public/metadata/OpenGraph.webp",
      },
    ],
  },
}

export default function Web() {
  return (
    <>
      <section className="max-w-screen min-h-screen w-full overflow-hidden bg-[var(--color-quinary)] dark:bg-[var(--color-background)]">
        <div className="container mx-auto flex flex-col items-center justify-center space-y-6 py-20">
          <Title>Ajude seus clientes instantaneamente com Bots Channel</Title>
          <div className="flex items-center space-x-2">
            <span className="w-12 border-b-1 border-[var(--color-primary-50)]" />
            <span className="text-center text-xl font-light text-[var(--color-primary)]">Lançamento em</span>
            <span className="w-12 border-b-1 border-[var(--color-primary-50)]" />
          </div>
          <Timer />
          <div className="flex flex-col items-center justify-center space-y-3">
            <Button
              as={Link}
              href="/contact"
              variant="solid"
              size="lg"
              className="bg-[var(--color-primary)] p-8 text-xl text-white"
            >
              Entre na lista de espera
            </Button>
            <div className="flex items-center text-lg font-light text-white">
              <div className="flex items-center space-x-2">
                <span className="w-12 border-b-1 border-[var(--color-primary-50)]" />
                <span className="color-[var(--color-primary)]">OU</span>
                <span className="w-12 border-b-1 border-[var(--color-primary-50)]" />
              </div>
            </div>
            <Button as={Link} variant="ghost" size="md" href="/chatbot-demo" className="flex items-center space-x-2">
              <CiPlay1 />
              Ver demonstração ( em breve )
            </Button>
          </div>
        </div>
        <Wave cor1="var(--color-tertiary)" cor2="var(--color-quaternary)" />
        <div className="max-w-screen flex min-h-screen flex-col bg-[var(--color-tertiary)] pb-8">
          <div className="container mx-auto mb-8 flex flex-col items-center justify-center space-y-8" id="resources">
            <Title>
              Transforme suas conversa
              <br />
              em vendas
            </Title>
            <SubTitle>
              Centralize seu time comercial e ganhe eficiência com <br />
              chatbot de primeiro contato, distribuição automática de potenciais clientes
            </SubTitle>
          </div>
          <div className="container mx-auto mb-6">
            <ScrollConversation />
          </div>
        </div>
        <Ondulado color="var(--color-tertiary)" />
        <div className="container mx-auto flex h-screen flex-col items-center justify-center space-y-8 py-20">
          <Title id="integrations">Integre com as ferramentas que você já usa</Title>
          <SubTitle>
            Nós oferecemos suporte para integração com as ferramentas mais populares como Shopify, Slack e mais.
          </SubTitle>
          <Image src={Placeholder} alt="Placeholder" />
        </div>
        <Ondulado color="var(--color-tertiary)" rotate />
        <section className="min-h-screen w-full bg-[var(--color-tertiary)] dark:bg-[var(--color-background)]">
          <div className="container mx-auto flex flex-col items-center justify-center space-y-8 py-20">
            <Title>Cubra todos os pontos de contato da jornada do cliente automaticamente</Title>
            <SubTitle>
              Agora suas relações com o cliente podem se concentrar na otimização, escalar por meio da automação e
              gerenciar clientes de alto nível.
            </SubTitle>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <MainCard
                title="Suporte ao Cliente"
                features={[
                  "Resolva problemas dos clientes",
                  "Responda perguntas comuns com um agente virtual",
                  "Crie tickets de suporte",
                  "Envie links para artigos do centro de ajuda ou outro conteúdo educacional",
                  "Transferir para agentes ao vivo",
                ]}
                call="Contrate Bots Channel como um Agente de Suporte ao Cliente"
                icon={<PiLifebuoyDuotone />}
              />
              <MainCard
                title="Vendas"
                features={[
                  "Inicialize conversas proativamente com saudações",
                  "Eduque sobre produtos e serviços",
                  "Colete leads e passe-os para listas de email marketing",
                  "Lance bots de IA em páginas de destino para aumentar a conversão",
                  "Transferir para agentes ao vivo",
                ]}
                call="Contrate Bots Channel como um Agente de Vendas"
                icon={<PiMegaphoneSimpleDuotone />}
              />
              <MainCard
                title="Marketing"
                features={[
                  "Qualifique e segmente leads",
                  "Crie ofertas de vendas personalizadas",
                  "Passe leads para CRM",
                  "Transfira chats qualificados para representantes de vendas",
                  "Agende reuniões",
                ]}
                call="Contrate Bots Channel como um Agente de Marketing"
                icon={<PiMoneyDuotone />}
              />
            </div>
          </div>
        </section>
        <Ondulado color="var(--color-tertiary)" bgColor="var(--color-background)" />
        <section className="blob-container min-h-screen w-full bg-[var(--color-primary)] dark:bg-[var(--color-background)]">
          <div className="blob" />
          <div className="container mx-auto flex flex-col items-center justify-center space-y-8 py-20">
            <Title mode="highlight">
              Ache o plano que se encaixa
              <br /> melhor na sua empresa
            </Title>
            <SubTitle>
              Tudo que voce precisa para tornar a experiência da sua empresa unica por um preço em conta
            </SubTitle>
            <PlansContainer />
            <ComparePlans />
          </div>
        </section>
      </section>
    </>
  )
}
