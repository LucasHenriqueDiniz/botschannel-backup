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
  { key: "feature", label: "Recurso" },
  { key: "free", label: "Grátis" },
  { key: "starter", label: "Inicial" },
  { key: "professional", label: "Profissional" },
  { key: "business", label: "Corporativo" },
]

export const PricingRows: DetailedPlanTableRows[] = [
  {
    key: "1",
    feature: "Preço / mês (cobrado anualmente)",
    free: "$0",
    starter: "R$ 229",
    professional: "R$ 688",
    business: "BOTÃO",
  },
  {
    key: "2",
    feature: "Preço / mês (cobrado mensalmente)",
    free: "$0",
    starter: "R$250",
    professional: "R$750",
    business: "BOTÃO",
  },
]

export const FundamentalsRows: DetailedPlanTableRows[] = [
  {
    key: "Fundamentals1",
    feature: "Chatbots Ativos",
    free: 1,
    starter: 5,
    professional: "Ilimitado",
    business: "Ilimitado",
    description:
      "Um chatbot ativo é um chatbot que está conectado a um widget de chat ao vivo ou a um canal de mensagens e está ativamente lidando com conversas.",
  },
  {
    key: "Fundamentals2",
    feature: "Chats por Mês",
    free: "500 mensagens válidas",
    starter: "1000 mensagens válidas",
    professional: "5000 mensagens válidas",
    business: "Pacote de chats personalizado",
    description: "O número de conversas que podem ser tratadas pelo chatbot em um mês.",
  },
  {
    key: "Fundamentals3",
    feature: "Mensagens do Widget",
    free: "500 mensagens",
    starter: "3000 mensagens",
    professional: "Ilimitado",
    business: "Ilimitado",
    description: "Mensagens do widget são mensagens enviadas pelo chatbot através do widget de chat ao vivo no site.",
  },
  {
    key: "Fundamentals4",
    feature: "Modelos de Chatbot",
    free: "Básico",
    starter: "Básico",
    professional: "Avançado",
    business: "Personalizado",
    description:
      "Modelos de chatbot são chatbots pré-construídos que podem ser personalizados e implantados rapidamente.",
  },
  {
    key: "Fundamentals5",
    feature: "Histórias",
    free: "Ilimitado",
    starter: "Ilimitado",
    professional: "Ilimitado",
    business: "Ilimitado",
    description: "Histórias são uma maneira de criar conversas interativas de chatbot com vários passos.",
  },
  {
    key: "Fundamentals6",
    feature: "Ações de Botão",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description: "As ações de botão são uma maneira de criar conversas interativas de chatbot com vários passos.",
  },
]

export const IntegrationsRows: DetailedPlanTableRows[] = [
  {
    key: "Integrations1",
    feature: "Widget de Chat",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description:
      "O widget de chat é uma interface de chat ao vivo que permite que os usuários interajam com o chatbot.",
  },
  {
    key: "Integrations2",
    feature: "WhatsApp",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description: "A integração do WhatsApp permite que os usuários interajam com o chatbot através do WhatsApp.",
  },
  {
    key: "Integrations3",
    feature: "Facebook Messenger",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description:
      "A integração do Facebook Messenger permite que os usuários interajam com o chatbot através do Facebook Messenger.",
  },
  {
    key: "Integrations4",
    feature: "Instagram",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description: "A integração do Instagram permite que os usuários interajam com o chatbot através do Instagram.",
  },
  {
    key: "Integrations5",
    feature: "Telegram",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description: "A integração do Telegram permite que os usuários interajam com o chatbot através do Telegram.",
  },
  {
    key: "Integrations99",
    feature: "Integrações Personalizadas",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description: "Integrações personalizadas são adaptadas às suas necessidades e casos de uso específicos.",
  },
]

export const AnalyticsRows: DetailedPlanTableRows[] = [
  {
    key: "Analytics1",
    feature: "Todas as mensagens",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description: "Todas as mensagens incluem todas as conversas e interações com o chatbot.",
  },
  {
    key: "Analytics2",
    feature: "Popularidade das interações",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description:
      "A popularidade das interações fornece insights sobre as interações de usuário mais populares com o chatbot.",
  },
  {
    key: "Analytics3",
    feature: "Período mais movimentado",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description: "Mapas de calor fornecem insights visuais sobre as interações do usuário com o chatbot.",
  },
  {
    key: "Analytics4",
    feature: "Retenção de usuários",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description:
      "As métricas de retenção de usuários fornecem insights sobre a taxa de engajamento e retenção de usuários.",
  },
  {
    key: "Analytics5",
    feature: "Satisfação do usuário",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description:
      "As métricas de satisfação do usuário fornecem insights sobre o feedback e os níveis de satisfação do usuário.",
  },
  {
    key: "Analytics6",
    feature: "Taxas de conversão",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description:
      "As taxas de conversão fornecem insights sobre a eficácia do chatbot em converter usuários em clientes.",
  },
  {
    key: "Analytics7",
    feature: "Relatórios Personalizados",
    free: false,
    starter: false,
    professional: false,
    business: true,
    description:
      "Relatórios personalizados fornecem insights e análises personalizadas com base em seus requisitos específicos.",
  },
]

export const ProductEducationAndSupportRows: DetailedPlanTableRows[] = [
  {
    key: "ProductEducationAndSupport1",
    feature: "Base de Conhecimento",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description:
      "A base de conhecimento é um repositório de artigos, guias e tutoriais para ajudar os usuários a começar.",
  },
  {
    key: "ProductEducationAndSupport2",
    feature: "Suporte por E-mail",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description: "O suporte por e-mail fornece assistência via e-mail de especialistas em chatbot.",
  },
  {
    key: "ProductEducationAndSupport3",
    feature: "Assistência de Construção",
    free: false,
    starter: true,
    professional: true,
    business: true,
    description: "A assistência de construção fornece orientação e suporte para construção e implantação de chatbots.",
  },
  {
    key: "ProductEducationAndSupport4",
    feature: "Suporte por Chat ao Vivo",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description: "O suporte por chat ao vivo fornece assistência em tempo real de especialistas em chatbot.",
  },
  {
    key: "ProductEducationAndSupport5",
    feature: "Manutenção do Chatbot",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description:
      "A manutenção do chatbot inclui atualizações regulares, correções de bugs e otimizações de desempenho.",
  },
  {
    key: "ProductEducationAndSupport6",
    feature: "Gerente de Conta Dedicado",
    free: false,
    starter: false,
    professional: false,
    business: true,
    description: "Um gerente de conta dedicado fornece suporte personalizado e orientação para seu chatbot.",
  },
  {
    key: "ProductEducationAndSupport7",
    feature: "Treinamento Personalizado",
    free: false,
    starter: false,
    professional: false,
    business: true,
    description:
      "O treinamento personalizado fornece sessões de treinamento personalizadas para sua equipe sobre como usar a plataforma do chatbot.",
  },
]

export const SecurityAndComplianceRows: DetailedPlanTableRows[] = [
  {
    key: "SecurityAndCompliance1",
    feature: "Criptografia de Dados",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description:
      "A criptografia de dados garante que todos os dados transmitidos e armazenados pelo chatbot sejam seguros.",
  },
  {
    key: "SecurityAndCompliance2",
    feature: "Conformidade e Parceria Meta",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description:
      "O chatbot é desenvolvido em parceria com a Meta, garantindo conformidade com os mais altos padrões de segurança e privacidade. Como Meta Partner, garantimos a estabilidade e a segurança do seu chatbot, enquanto outros podem correr o risco de interrupções no serviço e penalidades por não serem Meta Partners.",
  },
  {
    key: "SecurityAndCompliance3",
    feature: "Conformidade com a LGPD",
    free: true,
    starter: true,
    professional: true,
    business: true,
    description: "O chatbot é desenvolvido em conformidade com a Lei Geral de Proteção de Dados (LGPD) do Brasil.",
  },
  {
    key: "SecurityAndCompliance4",
    feature: "Auditorias de Segurança",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description: "Auditorias de segurança regulares garantem que o chatbot atenda aos mais altos padrões de segurança.",
  },
  {
    key: "SecurityAndCompliance5",
    feature: "Certificações de Segurança",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description:
      "Certificações de segurança garantem que o chatbot atenda aos mais altos padrões de segurança e privacidade.",
  },
  {
    key: "SecurityAndCompliance6",
    feature: "Políticas de Privacidade",
    free: false,
    starter: false,
    professional: true,
    business: true,
    description:
      "Políticas de privacidade claras e transparentes garantem que os usuários saibam como seus dados são usados e protegidos.",
  },
  {
    key: "SecurityAndCompliance7",
    feature: "Contratos de Nível de Serviço",
    free: false,
    starter: false,
    professional: false,
    business: true,
    description:
      "Contratos de nível de serviço garantem que o chatbot atenda aos mais altos padrões de desempenho e disponibilidade.",
  },
]
