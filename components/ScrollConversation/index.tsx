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
    { text: "Hello!", isUser: false, timestamp: "12:00 PM", id: "Engage-1" },
    {
      text: "Welcome to our website. How can I assist you today?",
      isUser: false,
      timestamp: "12:01 PM",
      id: "Engage-2",
    },
    {
      text: "I'm interested in your products. Can you tell me more about them?",
      isUser: true,
      timestamp: "12:02 PM",
      id: "Engage-3",
    },
    {
      text: "Sure! We have a wide range of products to offer. What are you specifically looking for?",
      isUser: false,
      timestamp: "12:03 PM",
      id: "Engage-4",
    },
    {
      text: "I'm looking for something in the tech category. Do you have any recommendations?",
      isUser: true,
      timestamp: "12:04 PM",
      id: "Nurture-5",
    },
    {
      text: "Absolutely! We have the latest tech gadgets available, from smartphones to smart home devices. What features are you interested in?",
      isUser: false,
      timestamp: "12:05 PM",
      id: "Nurture-6",
    },
    {
      text: "I'm particularly interested in devices with AI capabilities.",
      isUser: true,
      timestamp: "12:06 PM",
      id: "Nurture-7",
    },
    {
      text: "Great choice! Our AI-powered devices can provide seamless integration and intelligent assistance. Are you looking for something specific?",
      isUser: false,
      timestamp: "12:07 PM",
      id: "Qualify-8",
    },
    {
      text: "Yes, I'm looking for a smartphone with advanced AI features. Can you recommend any?",
      isUser: true,
      timestamp: "12:08 PM",
      id: "Convert-9",
    },
    {
      text: "Certainly! Our latest smartphone model, XYZ-2000, offers cutting-edge AI capabilities, including voice recognition and predictive analytics. Would you like to learn more about it?",
      isUser: false,
      timestamp: "12:09 PM",
      id: "Convert-10",
    },
    { text: "Yes, please provide more details.", isUser: true, timestamp: "12:10 PM", id: "Convert-11" },
    {
      text: "Here are the key features of XYZ-2000: [list of features]. It's currently on a special promotional offer with free shipping. Would you like to proceed with the purchase?",
      isUser: false,
      timestamp: "12:11 PM",
      id: "Convert-12",
    },
    {
      text: "Yes, I'm interested in purchasing. How do I proceed?",
      isUser: true,
      timestamp: "12:12 PM",
      id: "Convert-13",
    },
    {
      text: "Great! Let me guide you through the checkout process. First, please provide your shipping address.",
      isUser: false,
      timestamp: "12:13 PM",
      id: "Convert-14",
    },
  ])

  const cards = [
    {
      title: "Engage",
      text: "Reach out to visitors proactively using personalized chatbot greetings. Turn website visits into sales opportunities.",
      active: activeSection === "Engage",
    },
    {
      title: "Nurture",
      text: "Keep the conversation going with valuable insights and recommendations. Guide prospects through their decision-making process.",
      active: activeSection === "Nurture",
    },
    {
      title: "Qualify",
      text: "Gather essential information about your prospects to identify potential leads. Streamline your sales process and focus on high-value opportunities.",
      active: activeSection === "Qualify",
    },
    {
      title: "Convert",
      text: "Seal the deal by addressing objections and providing personalized offers. Ensure a smooth transition from prospect to customer.",
      active: activeSection === "Convert",
    },
  ]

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
    <div className="container mx-auto flex h-[75vh] items-center justify-center gap-8">
      <div className="flex h-full w-full flex-col items-center justify-between gap-4">
        {cards.map((card) => (
          <ScrollConversationCard card={card} onClick={() => handleActiveSection(card.title)} key={card.title} />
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
