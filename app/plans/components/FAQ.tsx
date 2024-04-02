"use client"
import { Button } from "@nextui-org/react"
import LinhaOndulada from "components/Wave/LinhaOndulada"
import { motion } from "framer-motion"
import React, { useState } from "react"
import { IoIosArrowDown } from "react-icons/io"

const FAQ = () => {
  const initialFAQ = [
    {
      question: "What is a paid chat?",
      answer:
        "It’s a chat that contains at least one successful interaction between the user and the chatbot. You’ll never pay for spam chats.",
    },
    {
      question: "How many chatbots can I create?",
      answer:
        "You can create as many chatbots as you need, but the number of active bots depends on your pricing plan.",
    },
    {
      question: "How can I get an invoice?",
      answer: "We’ll email you an invoice at the provided email address after each successful payment.",
    },
    {
      question: "Can I use ChatBot on several websites?",
      answer: "Yes, you can use your chatbots on multiple websites.",
    },
    {
      question: "What payment forms do you accept?",
      answer: "We accept major credit cards including Visa, Mastercard, American Express, and Discover.",
    },
    {
      question: "Is there any contract required?",
      answer: "No, there are no contracts or hidden fees. You can cancel anytime.",
    },
    {
      question: "What happens after my trial ends?",
      answer:
        "You lose access to your ChatBot dashboard. However, your data and setup remain intact and safe. To log in to ChatBot again, you need to provide your credit card details.",
    },
    {
      question: "Do I need to provide my credit card details to register?",
      answer:
        "We don’t require your credit card details to start your free trial. We’ll need them when your trial is over and you decide to upgrade to a paid plan. You can unsubscribe anytime.",
    },
    {
      question: "What is a Story?",
      answer:
        "It’s a conversation scenario between the chatbot and your users. One Story can be assigned to multiple chatbots on your website and messaging platforms including Facebook Messenger, Slack, or LiveChat.",
    },
    {
      question: "Can I respond to chats that are handled by my chatbot?",
      answer:
        "Yes. A chatbot can transfer a chat to a human agent or create a ticket when you use the LiveChat integration.",
    },
    {
      question: "What languages does ChatBot support?",
      answer: "ChatBot lets you build bots in any language, but the ChatBot app is available only in English.",
    },
    {
      question: "Where do you store data?",
      answer: "ChatBot stores its customers’ information in a data center located near Dublin (Ireland).",
    },
    {
      question: "Do you provide tips on how to create a chatbot?",
      answer:
        "We provide Help Center materials, videos, and the Chatbot Best Practices Guide, which can help you create well-optimized chatbots.",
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
        {isOpen ? "Show less questions" : "Show more questions"}
        <IoIosArrowDown className={`ml-2 ${isOpen ? "rotate-180 transform" : ""}`} />
      </Button>
      <LinhaOndulada color="var(--color-highlight)" />
    </>
  )
}

export default FAQ
