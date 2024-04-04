"use client"
import { Card, Tab, Tabs } from "@nextui-org/react"
import Image from "next/image"
import Link from "next/link"
import { OnlyFreePlanCard } from "components/Plans/Plans"
import { useState } from "react"
import PlaceholderIntegrations from "public/apps/placeholder.svg"
import BotStudio from "public/showcase/bot-studio.png"
import BotStudio2 from "public/showcase/bot-studio2.png"

interface WhyUsCard {
  key: string
  title: string
  description: string
  children: React.ReactNode
}

const WhyUsCards: WhyUsCard[] = [
  {
    key: "1",
    title: "Plano gratuito",
    description:
      "Teste o Bots Channel gratuitamente com nosso plano gratuito. Escolha o plano que melhor se adapta às suas necessidades e comece a criar chatbots incríveis.",
    children: (
      <Link href="/plans" onClick={(e) => e.preventDefault()}>
        <OnlyFreePlanCard />
      </Link>
    ),
  },
  {
    key: "2",
    title: "Bot Studio",
    description:
      "Com o Bot Studio, você pode criar chatbots de forma simples e rápida, sem precisar de conhecimento em programação e com uma interface intuitiva.",
    children: (
      <Image src={BotStudio} alt="Bot Studio" width={888} className="h-auto w-auto" height={500} quality={100} />
    ),
  },
  {
    key: "3",
    title: "Widgets personalizados",
    description: "Utilize widgets personalizados para criar chatbots incríveis e personalizados para o seu negócio.",
    children: (
      <Image
        src={BotStudio2}
        alt="Widgets personalizados"
        width={888}
        className="h-auto w-auto"
        height={500}
        quality={100}
      />
    ),
  },
  {
    key: "4",
    title: "Integrações com outras plataformas",
    description: "Integre o Bots Channel com outras plataformas e crie chatbots incríveis para o seu negócio.",
    children: (
      <Image
        src={PlaceholderIntegrations}
        alt="Integrações com outras plataformas"
        width={500}
        className="h-auto w-auto"
        height={500}
        quality={100}
      />
    ),
  },
]

const TabTitle = ({ title, description, selected }: { title: string; description: string; selected: string }) => {
  return (
    <div className="flex h-full flex-col items-center justify-start">
      <h2
        className="mb-4 whitespace-pre-wrap text-center text-2xl font-bold text-gray-300 transition-colors duration-300"
        style={{
          color: WhyUsCards.find((card) => card.title === title)?.key === selected ? "var(--color-primary)" : "",
        }}
      >
        {title}
      </h2>
      <p className="h-full w-full flex-wrap whitespace-pre-wrap text-start text-lg text-gray-500">{description}</p>
    </div>
  )
}
const WhyUs = () => {
  const [selected, setSelected] = useState("1")

  return (
    <>
      <div className="container mx-auto flex flex-col items-center justify-center space-y-8 pb-10">
        <Tabs
          aria-label="Options"
          selectedKey={selected}
          className="flex min-h-[200px] flex-col items-center justify-center py-10"
          classNames={{
            tab: "min-h-[200px] w-full max-w-[350px] flex",
            tabList: "min-h-[200px] w-full flex",
            tabContent: "h-full",
          }}
        >
          {WhyUsCards.map((card) => (
            <Tab
              key={card.key}
              title={<TabTitle title={card.title} description={card.description} selected={selected} />}
              onMouseEnter={() => setSelected(card.key)}
            >
              {/* add motion-frame to animate */}
              <Card className="flex min-h-[500px] w-full max-w-[60vw] flex-col items-center justify-center p-0 text-center">
                {card.children}
              </Card>
            </Tab>
          ))}
        </Tabs>
      </div>

      <div className="container mx-auto flex flex-col items-center justify-center">
        <h3 className="mb-0 mt-2 max-w-2xl text-center text-3xl font-light">
          Tudo isso e muito mais com o Bots Channel
        </h3>
      </div>
    </>
  )
}

export default WhyUs
