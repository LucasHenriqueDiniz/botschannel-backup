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

export const metadata: Metadata = {
  metadataBase: new URL("https://www.botschannel.com/"),
  title: "Bots Channel",
  description: "Help customers instantly with Bots Channel",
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
    title: "Bots Channel - Help customers instantly with Bots Channel",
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
          <Title>
            Help customers instantly <br /> with Bots Channel
          </Title>
          <div className="flex items-center space-x-2">
            <span className="w-12 border-b-1 border-[var(--color-primary-50)]" />
            <span className="text-center text-xl font-light text-[var(--color-primary)]">Full release coming soon</span>
            <span className="w-12 border-b-1 border-[var(--color-primary-50)]" />
          </div>
          <Timer />
          <div className="flex flex-col items-center justify-center space-y-3">
            <Button variant="solid" size="lg" className="bg-[var(--color-primary)] p-8 text-xl text-white">
              Join the waitlist
            </Button>
            <div className="flex items-center text-lg font-light text-white">
              <div className="flex items-center space-x-2">
                <span className="w-12 border-b-1 border-[var(--color-primary-50)]" />
                <span className="color-[var(--color-primary)]">OR</span>
                <span className="w-12 border-b-1 border-[var(--color-primary-50)]" />
              </div>
            </div>
            <Button variant="ghost" size="md" href="/chatbot-demo" className="flex items-center space-x-2">
              <CiPlay1 />
              View a demo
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
          <Title id="integrations">Integrate with your favorite apps</Title>
          <SubTitle>We offer support to integrate with the most popular apps like Shopify, Slack, and more.</SubTitle>
          <Image src={Placeholder} alt="Placeholder" />
        </div>
        <Ondulado color="var(--color-tertiary)" rotate />
        <section className="min-h-screen w-full bg-[var(--color-tertiary)] dark:bg-[var(--color-background)]">
          <div className="container mx-auto flex flex-col items-center justify-center space-y-8 py-20">
            <Title>Cover all customer journey touchpoints automatically</Title>
            <SubTitle>
              Now your customer relations can focus on optimization, scale up through automation, and manage top-tier
              clients.
            </SubTitle>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <MainCard
                title="Support"
                features={[
                  "Resolve customers' problems",
                  "Answer common questions with a virtual agent",
                  "Create support tickets",
                  "Send links to help center articles or other educational content",
                  "Transfer to live agents",
                ]}
                call="Hire Bots Channel as a Support Agent"
                icon={<PiLifebuoyDuotone />}
              />
              <MainCard
                title="Sales"
                features={[
                  "Initiate conversations proactively with greetings",
                  "Educate about products and services",
                  "Collect leads and pass them to email marketing lists",
                  "Launch AI bots on landing pages to boost conversion",
                  "Transfer to live agents",
                ]}
                call="High Bots Channel as a Sales Agent"
                icon={<PiMegaphoneSimpleDuotone />}
              />
              <MainCard
                title="Marketing"
                features={[
                  "Qualify and segment leads",
                  "Create personalized sales offers",
                  "Pass leads to CRM",
                  "Transfer qualified chats to sales representatives",
                  "Schedule meetings",
                ]}
                call="Hire Bots Channel as a Marketing Agent"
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
              Find the plan that fits
              <br /> your company the best
            </Title>
            <SubTitle>
              Tudo que voce precisa para tornar a experiencia da sua empresa unica por um preço em conta
            </SubTitle>
            <PlansContainer />
            <ComparePlans />
          </div>
        </section>
      </section>
    </>
  )
}
