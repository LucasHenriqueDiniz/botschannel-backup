"use client"
import { Button, Divider, Link, Tooltip } from "@nextui-org/react"
import Image from "next/image"
import { RxDiscordLogo } from "react-icons/rx"
import { SlSocialGithub, SlSocialLinkedin } from "react-icons/sl"
import Wave from "components/Wave/Wave"
import Icon from "public/icon/logo-outline.webp"
import links from "public/links"

const SocialMediaButton = ({
  href,
  children,
  tooltip,
}: {
  href: string
  children: React.ReactNode
  tooltip: string
}) => {
  return (
    <Tooltip
      content={tooltip}
      placement="top"
      className="flex items-center justify-center rounded-full bg-[var(--color-primary)] text-white"
    >
      <Button
        className="flex items-center justify-center rounded-full bg-[var(--color-primary)] p-0 text-xl text-white"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        variant="solid"
        isIconOnly
      >
        {children}
      </Button>
    </Tooltip>
  )
}

const Footer = () => {
  const GetCurrentYear = new Date().getFullYear()

  const handleClick = (event: any) => {
    console.log(event)
  }

  return (
    <>
      <Wave cor2="var(--color-quaternary)" cor1="var(--color-quinary)" reflect waveContainerId="footer" />

      <footer className="bg-[var(--color-quinary)] p-6 pt-0 text-gray-700 dark:text-gray-300">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="flex flex-col items-start justify-start gap-2">
              <h4 className="mb-2 text-lg font-bold">Produto</h4>
              <Link href="/plans">Planos</Link>
              <Link href="/chatbot-demo" onClick={handleClick}>
                Demonstração do ChatBot
              </Link>
              <Link href="/product">Contrutor Visual</Link>
              <Link isDisabled href="/product">
                LiveChat
              </Link>
              <Link isDisabled href="/product">
                Inteligência Artificial
              </Link>
              <Link isDisabled href="/product">
                Analíticas
              </Link>
            </div>
            <div className="flex flex-col items-start justify-start gap-2">
              <h4 className="mb-2 text-lg font-bold">Soluções</h4>
              <Link isDisabled href="/solutions">
                Marketing
              </Link>
              <Link isDisabled href="/solutions">
                Suporte ao Cliente
              </Link>
              <Link isDisabled href="/solutions">
                Vendas
              </Link>
              <Tooltip content="In development" placement="top">
                <Link className="cursor-not-allowed" href="#">
                  Educação
                </Link>
              </Tooltip>
            </div>
            <div className="flex flex-col items-start justify-start gap-2">
              <h4 className="mb-2 text-lg font-bold">Resources</h4>
              <Link isDisabled href="/resources">
                Centro de ajuda
              </Link>
              <Link isDisabled href="/resources">
                API & Desenvolvedores
              </Link>
              <Link isDisabled href="/resources">
                Chatbot Academy
              </Link>
              <Link isDisabled href="/resources">
                Novidades
              </Link>
              <Link isDisabled href="/resources">
                Chatbot Melhores Práticas
              </Link>
            </div>
            <div className="flex flex-col items-start justify-start gap-2">
              <h4 className="mb-2 text-lg font-bold">Empresa</h4>
              <Tooltip content="Em Desenvolvimento" placement="top">
                <Link className="cursor-not-allowed" href="#">
                  Sobre Nós
                </Link>
              </Tooltip>
              <Link isDisabled href="/company">
                Programa de Parceiros
              </Link>
              <Link isDisabled href="/company">
                Imprensa
              </Link>
              <Tooltip content="Em Desenvolvimento" placement="top">
                <Link className="cursor-not-allowed" href="#">
                  Carreiras
                </Link>
              </Tooltip>
              <Link isDisabled href="/company">
                LiveChat Incubator
              </Link>
            </div>
          </div>
          <Divider className="my-4" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <p className="text-md font-bold">Contrua seu ChatBot gratuitamente</p>
              <Button href="/plans" variant="solid" className="rounded-full bg-[var(--color-primary)] text-white">
                Comece Grátis
              </Button>
            </div>
            <div className="flex gap-2">
              <SocialMediaButton href={links.github} tooltip="GitHub">
                <SlSocialGithub />
              </SocialMediaButton>
              <SocialMediaButton href={links.linkedin} tooltip="LinkedIn">
                <SlSocialLinkedin />
              </SocialMediaButton>
              <SocialMediaButton href={links.discord} tooltip="Discord">
                <RxDiscordLogo />
              </SocialMediaButton>
              <SocialMediaButton href={links.platform} tooltip="Bots Channel - Platform">
                <Image src={Icon} alt="Bots Channel" width={30} />
              </SocialMediaButton>
            </div>
          </div>
          <Divider className="my-4" />
          <div className="space-y-2 text-sm font-light">
            <p className=" font-normal">© {GetCurrentYear} Bots Channel. Todos os Direitos Reservados.</p>
            <p>
              Utilizamos cookies e tecnologias semelhantes para aprimorar suas interações com nosso site e Serviços,
              inclusive quando você entra em contato conosco pelo chat. Isso inclui análise de tráfego, entrega de
              conteúdo personalizado e suporte aos nossos esforços de marketing. Ao acessar nosso site, interagir com
              nossos Serviços, você concorda em nos permitir e permitir que nossos parceiros usem cookies e tecnologias
              relacionadas em seu computador ou dispositivos. Clique na Política de Cookies para verificar como você
              pode controlar o uso de cookies por meio do seu dispositivo. Para entender como processamos seus dados,
              inclusive por meio de cookies, e interações conosco, por favor, leia nossa Política de Privacidade.
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
