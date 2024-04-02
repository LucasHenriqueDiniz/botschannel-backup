export interface DetailedPlanTableColumns {
  key: string
  label: string
}

export interface DetailedPlanTableRows {
  key: string
  feature: string
  free: boolean | number | string
  starter: boolean | number | string
  professional: boolean | number | string
  business: boolean | number | string | React.ReactNode
  description?: string
}

export const DefaultColumns: DetailedPlanTableColumns[] = [
  { key: "feature", label: "Feature" },
  { key: "free", label: "Free" },
  { key: "starter", label: "Starter" },
  { key: "professional", label: "Professional" },
  { key: "business", label: "Business" },
]

export const PricingRows: DetailedPlanTableRows[] = [
  {
    key: "1",
    feature: "Price / month (billed annually)",
    free: "$0",
    starter: "$29",
    professional: "$99",
    business: "BUTTON",
  },
  {
    key: "2",
    feature: "Price / month (billed monthly)",
    free: "$0",
    starter: "$39",
    professional: "$129",
    business: "BUTTON",
  },
]

export const FundamentalsRows: DetailedPlanTableRows[] = [
  {
    key: "Fundamentals1",
    feature: "Active Chatbots",
    free: 1,
    starter: 5,
    professional: "Unlimited",
    business: "Unlimited",
    description:
      "An active chatbot is a chatbot that is connected to a live chat widget or a messaging channel and is actively handling conversations.",
  },
  {
    key: "Fundamentals2",
    feature: "Chats per Month",
    free: "100 valid messages",
    starter: "500 valid messages",
    professional: "3000 valid messages",
    business: "Custom chats package",
    description: "The number of conversations that can be handled by the chatbot in a month.",
  },
  {
    key: "Fundamentals3",
    feature: "Widget Messages",
    free: "500 messages",
    starter: "2000 messages",
    professional: "Unlimited",
    business: "Unlimited",
    description: "Widget messages are messages sent by the chatbot through the live chat widget on the website.",
  },
  {
    key: "Fundamentals4",
    feature: "Chatbot Templates",
    free: "Basic",
    starter: "Basic",
    professional: "Advanced",
    business: "Custom",
    description: "Chatbot templates are pre-built chatbots that can be customized and deployed quickly.",
  },
  {
    key: "Fundamentals5",
    feature: "Stories",
    free: "Unlimited",
    starter: "Unlimited",
    professional: "Unlimited",
    business: "Unlimited",
    description: "Stories are a way to create interactive chatbot conversations with multiple steps.",
  },
  {
    key: "Fundamentals6",
    feature: "Button Actions",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description: "Button actions are a way to create interactive chatbot conversations with multiple steps.",
  },
]

export const IntegrationsRows: DetailedPlanTableRows[] = [
  {
    key: "Integrations1",
    feature: "Chat Widget",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description: "The chat widget is a live chat interface that allows users to interact with the chatbot.",
  },
  {
    key: "Integrations2",
    feature: "WhatsApp",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description: "WhatsApp integration allows users to interact with the chatbot through WhatsApp.",
  },
  {
    key: "Integrations3",
    feature: "Facebook Messenger",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description: "Facebook Messenger integration allows users to interact with the chatbot through Facebook Messenger.",
  },
  {
    key: "Integrations4",
    feature: "Instagram",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description: "Instagram integration allows users to interact with the chatbot through Instagram.",
  },
  {
    key: "Integrations5",
    feature: "Telegram",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description: "Telegram integration allows users to interact with the chatbot through Telegram.",
  },
  {
    key: "Integrations99",
    feature: "Custom Integrations",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description: "Custom integrations are tailored to your specific requirements and use cases.",
  },
]

export const AnalyticsRows: DetailedPlanTableRows[] = [
  {
    key: "Analytics1",
    feature: "All messages",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description: "All messages include all conversations and interactions with the chatbot.",
  },
  {
    key: "Analytics2",
    feature: "Popularity of interactions ",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description:
      "Popularity of interactions provides insights into the most popular user interactions with the chatbot.",
  },
  {
    key: "Analytics3",
    feature: "Busiest period",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description: "Heatmaps provide visual insights into user interactions with the chatbot.",
  },
  {
    key: "Analytics4",
    feature: "User retention",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description: "User retention metrics provide insights into user engagement and retention rates.",
  },
  {
    key: "Analytics5",
    feature: "User satisfaction",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description: "User satisfaction metrics provide insights into user feedback and satisfaction levels.",
  },
  {
    key: "Analytics6",
    feature: "Conversion rates",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description:
      "Conversion rates provide insights into the effectiveness of the chatbot in converting users into customers.",
  },
  {
    key: "Analytics7",
    feature: "Custom reports",
    free: false,
    starter: false,
    professional: false,
    business: true,
    description: "Custom reports provide tailored insights and analytics based on your specific requirements.",
  },
]

export const ProductEducationAndSupportRows: DetailedPlanTableRows[] = [
  {
    key: "ProductEducationAndSupport1",
    feature: "Knowledge Base",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description: "The knowledge base is a repository of articles, guides, and tutorials to help users get started.",
  },
  {
    key: "ProductEducationAndSupport2",
    feature: "Email Support",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description: "Email support provides assistance via email from chatbot experts.",
  },
  {
    key: "ProductEducationAndSupport3",
    feature: "Building Assistance",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description: "Building assistance provides guidance and support for building and deploying chatbots.",
  },
  {
    key: "ProductEducationAndSupport4",
    feature: "Live Chat Support",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description: "Live chat support provides real-time assistance from chatbot experts.",
  },
  {
    key: "ProductEducationAndSupport5",
    feature: "Chatbot Maintenance",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description: "Chatbot maintenance includes regular updates, bug fixes, and performance optimizations.",
  },
  {
    key: "ProductEducationAndSupport6",
    feature: "Dedicated Account Manager",
    free: false,
    starter: false,
    professional: false,
    business: true,
    description: "A dedicated account manager provides personalized support and guidance for your chatbot.",
  },
  {
    key: "ProductEducationAndSupport7",
    feature: "Custom Training",
    free: false,
    starter: false,
    professional: false,
    business: true,
    description:
      "Custom training provides tailored training sessions for your team on how to use the chatbot platform.",
  },
]

export const SecurityAndComplianceRows: DetailedPlanTableRows[] = [
  {
    key: "SecurityAndCompliance1",
    feature: "Data Encryption",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description: "Data encryption ensures that all data transmitted and stored by the chatbot is secure.",
  },
  {
    key: "SecurityAndCompliance2",
    feature: "GDPR Compliance",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description:
      "GDPR compliance ensures that the chatbot platform is compliant with the General Data Protection Regulation.",
  },
  {
    key: "SecurityAndCompliance3",
    feature: "HIPAA Compliance",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description:
      "HIPAA compliance ensures that the chatbot platform is compliant with the Health Insurance Portability and Accountability Act.",
  },
  {
    key: "SecurityAndCompliance4",
    feature: "PCI DSS Compliance",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description:
      "PCI DSS compliance ensures that the chatbot platform is compliant with the Payment Card Industry Data Security Standard.",
  },
  {
    key: "SecurityAndCompliance5",
    feature: "ISO 27001 Compliance",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description:
      "ISO 27001 compliance ensures that the chatbot platform is compliant with the International Organization for Standardization.",
  },
  {
    key: "SecurityAndCompliance6",
    feature: "Custom Compliance",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description:
      "Custom compliance ensures that the chatbot platform is compliant with your specific security and compliance requirements.",
  },
]
