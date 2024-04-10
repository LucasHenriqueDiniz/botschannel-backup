"use client"
import { motion } from "framer-motion"
import { useState } from "react"
import { Button } from "@nextui-org/react"
import LinhaOndulada from "components/Wave/LinhaOndulada"
import { IoIosArrowDown } from "react-icons/io"

const FAQ = () => {
  const initialFAQ = [
     {
       question: "O que é um chat pago?",
       answer:
         "É um chat que contém pelo menos uma interação bem-sucedida entre o usuário e o chatbot. Você nunca pagará por chats de spam.",
     },
     {
       question: "Como funciona o plano gratuito?",
       answer:
         "O plano gratuito permite que você use o ChatBot com um número limitado de chats. Você pode usá-lo por tempo ilimitado.",
     },
     {
       question: "Posso alterar meu plano posteriormente?",
       answer: "Sim, você pode alterar seu plano a qualquer momento. Você pode fazer upgrade ou downgrade do seu plano.",
     },
     {
       question: "Como posso obter uma fatura?",
       answer: "Enviaremos uma fatura para o endereço de e-mail fornecido após cada pagamento bem-sucedido.",
     },
     {
       question: "Posso usar o ChatBot em vários websites?",
       answer: "Sim, você pode usar seus chatbots em vários websites.",
     },
     {
       question: "Quais formas de pagamento vocês aceitam?",
       answer: "Aceitamos principais cartões de crédito incluindo Visa, Mastercard, American Express e Discover.",
     },
     {
       question: "É necessário algum contrato?",
       answer: "Sim e não. Você pode usar o ChatBot sem um contrato, mas precisa concordar com nossos Termos de Serviço.",
     },
     {
       question: "O que acontece se eu exceder o limite de chats?",
       answer:
     "Se você exceder o limite de chats, será cobrado por cada chat adicional de acordo com seu plano de preços.",
     },
     {
       question: "Preciso fornecer os detalhes do meu cartão de crédito para me registrar?",
       answer:
     "Sim, você precisa fornecer seu cartão de crédito para o plano GRATUITO. No entanto, você não será cobrado até decidir fazer upgrade para um plano pago.",
     },
     {
       question: "O que é uma Story?",
       answer:
         "É um cenário de conversa entre o chatbot e seus usuários. Uma Story pode ser atribuída a vários chatbots em seu website e plataformas de mensagens incluindo Facebook Messenger, Slack ou LiveChat.",
     },
     {
       question: "Posso responder aos chats que são tratados pelo meu chatbot?",
       answer:
     `Sim, você pode assumir a conversa a qualquer momento. Você também pode configurar uma notificação para ser informado quando o chatbot não puder lidar com a conversa.`,
   },
     {
       question: "Quais idiomas o chatbot da Bots Channel suporta?",
       answer: "O ChatBot permite que você construa bots em qualquer idioma, e você pode usar vários idiomas em um único chatbot.",
     },
     {
       question: "Onde você armazena os dados?",
       answer: "O Bots Channel armazena dados na nuvem. Usamos Amazon Web Services (AWS) para garantir a segurança dos dados.",
     },
     {
       question: "Vocês fornecem dicas sobre como criar um chatbot?",
       answer:
         "Nós fornecemos materiais do Centro de Ajuda, vídeos e o Guia de Melhores Práticas do Chatbot, que podem ajudá-lo a criar chatbots bem otimizados.",
     },
   ]
   

  const [isOpen, setIsOpen] = useState(false)
  const maxVisibleItems = 6 // Adjust this to control the number of FAQs initially shown

  const toggleShowMore = () => {
    setIsOpen(!isOpen)
    if (isOpen) {
      const element = document.getElementById("title")
      if (element) {
        window.scrollTo({
          top: element?.offsetTop - 250,
          behavior: "instant",
        })
      }
    }
  }

  return (
    <>
      <motion.div
        initial={{ height: 400 }}
        animate={isOpen ? { height: 1300 } : { height: 400 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-3 gap-4 border-t border-gray-300 pt-2 text-start"
      >
        {initialFAQ.slice(0, isOpen ? initialFAQ.length : maxVisibleItems).map((faq, index) => (
          <div key={index} className="hover flex max-w-[350px] flex-col p-2 text-white">
            <h4 id="title" className="mb-2 text-xl font-bold">
              {faq.question}
            </h4>
            <p className="text-lg font-light">{faq.answer}</p>
          </div>
        ))}
      </motion.div>
      <Button
        variant="ghost"
        className="mt-4 rounded-lg px-4 py-2 text-white focus:outline-none"
        onClick={toggleShowMore}
      >
        {isOpen ? "Esconder Perguntas" : "Mostrar Mais Perguntas"}
        <IoIosArrowDown className={`ml-2 ${isOpen ? "rotate-180 transform" : ""}`} />
      </Button>
      <LinhaOndulada color="var(--color-highlight)" />
    </>
  )
}

export default FAQ
