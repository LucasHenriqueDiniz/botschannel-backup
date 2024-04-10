import { Button, Card, Link } from "@nextui-org/react"
import Image from "next/image"
import BusinessRobot from "public/avatars/business-bot.webp"
import contactUsImage2 from "public/misc/Contact-Us-Banner.png"

const EtapasCards = () => {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center space-y-8 py-20">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card className="flex max-w-[400px] flex-col items-center justify-between bg-[var(--color-highlight)] p-4 text-white hover:scale-105">
          <h2 className="mb-6 text-center text-4xl font-extrabold text-[var(--color-primary)]">
            Teste o nosso plano gratuito
          </h2>
          <p className="mb-6 text-lg text-white">
            Teste o Bots Channel gratuitamente com nosso plano gratuito e veja como ele pode ajudar a sua empresa a
            crescer.
          </p>
          <Image src={BusinessRobot.src} alt="Business Robot" width={200} height={200} className="mb-4" />

          <Button
            as={Link}
            variant="solid"
            className="bg-[var(--color-primary)] text-white hover:scale-105"
            size="lg"
            href="/plans"
          >
            Teste agora
          </Button>
        </Card>
        {/* contact our team for more information card */}
        <Card className="flex max-w-[400px] flex-col items-center justify-between bg-[var(--color-primary)] p-4 text-white hover:scale-105">
          <h2 className="mb-6 text-center text-4xl font-extrabold text-[var(--color-highlight)]">
            Fale com a nossa equipe
          </h2>
          <p className="mb-6 text-lg">
            Entre em contato com a nossa equipe para saber mais sobre o Bots Channel e como ele pode ajudar a sua
            empresa.
          </p>
          <Image src={contactUsImage2.src} alt="Contact Us" width={400} height={400} className="mb-4" />
          <Button
            as={Link}
            variant="solid"
            className="bg-[var(--color-highlight)] hover:scale-105"
            size="lg"
            href="/plans"
          >
            Fale conosco
          </Button>
        </Card>
      </div>
    </div>
  )
}

export default EtapasCards
