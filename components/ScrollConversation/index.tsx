"use client"
import { Avatar } from "@nextui-org/react"
import { useEffect, useRef, useState } from "react"
import Logo from "../../public/logo/bots-channel-logo.svg"
import "./scrollConversation.css"

interface cardProps {
  card: {
    title: string
    text: string
    active: boolean
  }
}

interface messageType {
  text: string
  isUser: boolean
  section?: string
}

const ScrollConversationCard = ({ card }: cardProps) => {
  return (
    <div className={`flex flex-col space-y-8 rounded-lg p-8 ${card.active ? "bg-blue-400 text-white" : ""}`}>
      <h4 className="text-start text-4xl font-extrabold dark:text-white">{card.title}</h4>
      <p className="text-gray-500 dark:text-gray-400">{card.text}</p>
    </div>
  )
}

const Chat = ({
  messages,
  activeSection,
  setActiveSection,
  selectedMessage,
  setSelectedMessage,
}: {
  messages: messageType[]
  activeSection: string
  selectedMessage: messageType | null
  setActiveSection: (section: string) => void
  setSelectedMessage: (message: messageType | null) => void
}) => {
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  useEffect(() => {
    if (selectedMessage) {
      // scroll to selected message
      const index = messages.indexOf(selectedMessage)
      if (index > -1) {
        const message = document.getElementById(`message-${index}`)
        if (message) {
          message.scrollIntoView({ behavior: "smooth" })

          setTimeout(() => {
            setSelectedMessage(null)
          }, 600)
        }
      }
    }
  }, [selectedMessage])

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (selectedMessage) return

    const scrollTop = e.currentTarget.scrollTop
    const messageElements = Array.from(e.currentTarget.children) as HTMLElement[]
    const visibleMessageSections = messageElements
      .map((element: HTMLElement) => {
        const rect = element.getBoundingClientRect()
        return {
          section: element.dataset.section,
          visible: rect.top >= 0 && rect.bottom <= window.innerHeight,
        }
      })
      .filter(({ visible }) => visible)
    if (visibleMessageSections && visibleMessageSections[0] != undefined) {
      const activeSection = visibleMessageSections[0].section
      setActiveSection(activeSection || "")
    }
  }

  return (
    <div className="flex h-[60vh] w-[450px] flex-col items-center rounded-lg border-2 border-blue-500 bg-blue-400 text-white shadow-lg">
      <div className="flex w-full items-center justify-center gap-2 rounded-t-lg bg-white p-4">
        <Avatar className="min-w-[40px] max-w-[40px]" name="Bots Channel" src={Logo} />
        <div className="flex w-full flex-col">
          <h6 className="text-start text-4xl font-extrabold text-black">Support Channel</h6>
          <p className="text-gray-500 dark:text-gray-400">Live</p>
        </div>
      </div>
      <div className="messages-container space-y-8" onScroll={handleScroll}>
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex items-start ${message.isUser ? "justify-end" : "justify-start"}`}
            id={`message-${index}`}
            data-section={message.section}
          >
            {!message.isUser && <Avatar className="mr-2 min-w-[40px] max-w-[40px]" name="Bots Channel" src={Logo} />}
            <div
              className={`rounded-lg p-4 shadow ${
                message.isUser ? "rounded-tr-none bg-gray-200" : "rounded-tl-none bg-blue-200"
              }`}
            >
              <p className="text-md">{message.text}</p>
            </div>
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>
      <div className="mt-1 flex w-full items-center justify-center">
        <input
          type="text"
          className="w-full cursor-not-allowed rounded-lg bg-gray-200 px-4 py-2 text-gray-700 disabled:opacity-50"
          placeholder="Type your message..."
          disabled
        />
        <button
          type="button"
          className="ml-4 cursor-not-allowed rounded-lg bg-gray-400 px-4 py-2 text-white disabled:opacity-50"
          disabled
        >
          Send
        </button>
      </div>
    </div>
  )
}

const ScrollConversation = () => {
  const [activeSection, setActiveSection] = useState<string>("Engage")
  const [messages, setMessages] = useState<messageType[]>([
    { text: "Hello!", isUser: false, section: "Engage" },
    { text: "Welcome to our website. How can I assist you today?", isUser: false, section: "Engage" },
    { text: "I'm interested in your products. Can you tell me more about them?", isUser: true, section: "Engage" },
    {
      text: "Sure! We have a wide range of products to offer. What are you specifically looking for?",
      isUser: false,
      section: "Engage",
    },
    {
      text: "I'm looking for something in the tech category. Do you have any recommendations?",
      isUser: true,
      section: "Nurture",
    },
    {
      text: "Absolutely! We have the latest tech gadgets available, from smartphones to smart home devices. What features are you interested in?",
      isUser: false,
      section: "Nurture",
    },
    { text: "I'm particularly interested in devices with AI capabilities.", isUser: true, section: "Qualify" },
    {
      text: "Great choice! Our AI-powered devices can provide seamless integration and intelligent assistance. Are you looking for something specific?",
      isUser: false,
      section: "Qualify",
    },
    {
      text: "Yes, I'm looking for a smartphone with advanced AI features. Can you recommend any?",
      isUser: true,
      section: "Convert",
    },
    {
      text: "Certainly! Our latest smartphone model, XYZ-2000, offers cutting-edge AI capabilities, including voice recognition and predictive analytics. Would you like to learn more about it?",
      isUser: false,
      section: "Convert",
    },
    { text: "Yes, please provide more details.", isUser: true, section: "Convert" },
    {
      text: "Here are the key features of XYZ-2000: [list of features]. It's currently on a special promotional offer with free shipping. Would you like to proceed with the purchase?",
      isUser: false,
      section: "Convert",
    },
    { text: "Yes, I'm interested in purchasing. How do I proceed?", isUser: true, section: "Convert" },
    {
      text: "Great! Let me guide you through the checkout process. First, please provide your shipping address.",
      isUser: false,
      section: "Convert",
    },
  ])
  const [selectedMessage, setselectedMessage] = useState<messageType | null>(null)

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
    return messages.find((message) => message.section === section)
  }

  const handleActiveSection = (section: string) => {
    setActiveSection(section)
    const firstMessage = findFirstMessageSection(section)
    if (firstMessage) {
      setselectedMessage(firstMessage)
    } else {
      setselectedMessage(null)
    }
  }

  return (
    <div className="container mx-auto flex h-full items-center justify-center gap-8">
      <div className="flex w-full flex-col items-center justify-center">
        {cards.map((card) => (
          <div key={card.title} onClick={() => handleActiveSection(card.title)} className="cursor-pointer">
            <ScrollConversationCard card={card} />
          </div>
        ))}
      </div>
      <div className="flex h-full w-full flex-col items-center justify-center rounded-lg bg-blue-400 text-white">
        <div className="flex w-full items-center justify-center gap-2">
          <Chat
            messages={messages}
            activeSection={activeSection}
            selectedMessage={selectedMessage}
            setActiveSection={setActiveSection}
            setSelectedMessage={setselectedMessage}
          />
        </div>
      </div>
    </div>
  )
}

export default ScrollConversation
