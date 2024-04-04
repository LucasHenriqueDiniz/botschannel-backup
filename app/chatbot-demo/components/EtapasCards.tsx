import { Button, Card } from "@nextui-org/react"
import Image from "next/image"

import BusinessRobot from "public/avatars/business-bot.webp"

const EtapasCards = () => {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center space-y-8 pb-10 pt-20">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card className="flex max-w-[400px] flex-col items-center justify-center p-4">
          <Image src={BusinessRobot.src} alt="Normal Bot" width={200} height={200} className="mb-4" />
          <h2 className="mb-2 text-center text-3xl font-bold text-[var(--color-primary)]">
            Teste o nosso plano gratuito
          </h2>
          <p className="mb-6 text-lg text-gray-500">
            Teste o Bots Channel gratuitamente com nosso plano gratuito e veja como ele pode ajudar a sua empresa a
            crescer.
          </p>
          <Button variant="solid" className="bg-[var(--color-highlight)] hover:scale-105" size="lg" href="/plans">
            Teste agora
          </Button>
        </Card>
        <Card className="max-w-[400px] p-4">
          <p className="text-lg text-gray-500">
            Com o Bots Channel, você pode criar chatbots de forma simples e rápida, sem precisar de conhecimento em
            programação.
          </p>
        </Card>
      </div>
    </div>
  )
}

export default EtapasCards
