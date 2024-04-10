"use client"
import ChatComponent from "components/Widget/Chat"
import { MessageType } from "components/Widget/Types"
import { useGetVisibleMessages, useScrollToMessage } from "components/Widget/hooks"
import { useState } from "react"
import "./scrollConversation.css"

interface cardProps {
  card: {
    title: string
    text: string
    active: boolean
  }
  onClick: () => void
}

const ScrollConversationCard = ({ card, onClick }: cardProps) => {
  return (
    <div className={`scrollConversationCard ${card.active && "active"}`} onClick={onClick}>
      <h4 className="scrollCardTitle">{card.title}</h4>
      <p className="scrollCardText">{card.text}</p>
    </div>
  )
}

const ScrollConversation = () => {
  const getVisibleMessages = useGetVisibleMessages()
  const scrollToMessage = useScrollToMessage()

  const [activeSection, setActiveSection] = useState<string>("Engage")
  const [messages, _] = useState<MessageType[]>([
    { text: "Olá!", isUser: false, timestamp: "12:00 PM", id: "Engage-1" },
    {
      text: "Bem-vindo ao nosso site. Como posso ajudá-lo hoje?",
      isUser: false,
      timestamp: "12:01 PM",
      id: "Engage-2",
    },
    {
      text: "Estou interessado em seus produtos. Você pode me contar mais sobre eles?",
      isUser: true,
      timestamp: "12:02 PM",
      id: "Engage-3",
    },
    {
      text: "Claro! Temos uma ampla gama de produtos para oferecer. O que você está procurando especificamente?",
      isUser: false,
      timestamp: "12:03 PM",
      id: "Engage-4",
    },
    {
      text: "Estou procurando algo na categoria de tecnologia. Você tem alguma recomendação?",
      isUser: true,
      timestamp: "12:04 PM",
      id: "Nurture-5",
    },
    {
      text: "Absolutamente! Temos os últimos gadgets de tecnologia disponíveis, desde smartphones até dispositivos inteligentes para casa. Em quais recursos você está interessado?",
      isUser: false,
      timestamp: "12:05 PM",
      id: "Nurture-6",
    },
    {
      text: "Estou particularmente interessado em dispositivos com capacidades de IA.",
      isUser: true,
      timestamp: "12:06 PM",
      id: "Nurture-7",
    },
    {
      text: "Ótima escolha! Nossos dispositivos alimentados por IA podem oferecer integração perfeita e assistência inteligente. Você está procurando algo específico?",
      isUser: false,
      timestamp: "12:07 PM",
      id: "Qualify-8",
    },
    {
      text: "Sim, estou procurando um smartphone com recursos avançados de IA. Você pode recomendar algum?",
      isUser: true,
      timestamp: "12:08 PM",
      id: "Convert-9",
    },
    {
      text: "Certamente! Nosso último modelo de smartphone, XYZ-2000, oferece capacidades de IA de ponta, incluindo reconhecimento de voz e análise preditiva. Gostaria de saber mais sobre isso?",
      isUser: false,
      timestamp: "12:09 PM",
      id: "Convert-10",
    },
    { text: "Sim, por favor, forneça mais detalhes.", isUser: true, timestamp: "12:10 PM", id: "Convert-11" },
    {
      text: "Aqui estão as principais características do XYZ-2000: [lista de características]. Atualmente, ele está em uma oferta promocional especial com frete grátis. Gostaria de prosseguir com a compra?",
      isUser: false,
      timestamp: "12:11 PM",
      id: "Convert-12",
    },
    {
      text: "Sim, estou interessado em comprar. Como proceder?",
      isUser: true,
      timestamp: "12:12 PM",
      id: "Convert-13",
    },
    {
      text: "Ótimo! Deixe-me guiá-lo pelo processo de checkout. Primeiro, forneça seu endereço de entrega.",
      isUser: false,
      timestamp: "12:13 PM",
      id: "Convert-14",
    },
  ]);

  const cards = [
    {
      key: "Engage",
      title: "Engajar",
      text: "Aborde os visitantes proativamente usando saudações personalizadas do chatbot. Transforme as visitas ao site em oportunidades de vendas.",
      active: activeSection === "Engage",
    },
    {
      key: "Nurture",
      title: "Nutrir",
      text: "Mantenha a conversa com insights valiosos e recomendações. Guie os prospectos através do processo de tomada de decisão.",
      active: activeSection === "Nurture",
    },
    {
      key: "Qualify",
      title: "Qualificar",
      text: "Reúna informações essenciais sobre seus prospectos para identificar leads potenciais. Simplifique seu processo de vendas e concentre-se em oportunidades de alto valor.",
      active: activeSection === "Qualify",
    },
    {
      key: "Convert",
      title: "Converter",
      text: "Feche o negócio abordando objeções e fornecendo ofertas personalizadas. Garanta uma transição suave de prospecto para cliente.",
      active: activeSection === "Convert",
    },
  ];

  const findFirstMessageSection = (section: string) => {
    return messages.find((message) => message.id.startsWith(section))
  }

  const handleActiveSection = (section: string) => {
    const firstMessageInSection = findFirstMessageSection(section)
    console.log(firstMessageInSection)
    if (firstMessageInSection) {
      console.log(firstMessageInSection)
      console.log(firstMessageInSection)
      scrollToMessage(firstMessageInSection.id)
    }
  }

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const visibleMessages = getVisibleMessages()
    console.log(visibleMessages)
    if (visibleMessages.length > 0) {
      const firstVisibleMessage = visibleMessages[0]
      if (firstVisibleMessage) {
        const section = firstVisibleMessage.id.split("-")[0]
        setActiveSection(section || "")
      }
    }
    e.stopPropagation()
  }

  return (
    <div className="container mx-auto flex min-h-[75vh] items-center justify-center gap-8">
      <div className="flex h-full w-full flex-col items-center justify-between gap-4">
        {cards.map((card) => (
          <ScrollConversationCard card={card} onClick={() => handleActiveSection(card.key)} key={card.key} />
        ))}
      </div>
      <div className="flex h-full w-full flex-col items-center justify-center rounded-[1rem] bg-[var(--color-primary-50)] text-white">
        <div className="flex w-full items-center justify-center gap-2 ">
          <ChatComponent
            classnames={{ container: "shadow-xl" }}
            width="450px"
            height="70vh"
            messages={messages}
            onScroll={handleScroll}
            hideCloseButton
            dontAutoScrollToBottomOnOpen
            disableSendButton
          />
        </div>
      </div>
    </div>
  )
}

export default ScrollConversation
