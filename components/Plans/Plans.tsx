"use client"
import {
  Accordion,
  AccordionItem,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  getKeyValue,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Tooltip,
} from "@nextui-org/react"
import Image from "next/image"
import { CiCircleCheck } from "react-icons/ci"
import { IoIosArrowForward } from "react-icons/io"
import { Business, Free, Professional, Starter } from "public/plans"

interface feature {
  feature: string
  description: string
}

interface PlanCardProps {
  title: string
  description: string
  image: JSX.Element
  priceAnual: number | null
  priceMounthly: number | null
  instalationPrice: number | null
  features: feature[]
  mostPopular: boolean
  enterprise: boolean
}

const plans = [
  {
    title: "GRÁTIS",
    description: "Creça com o Bots Channel sem custos iniciais",
    image: <Image src={Free} alt="Grátis" height={125} quality={100} />,
    priceAnual: 0,
    priceMounthly: 0,
    instalationPrice: 350,
    features: [
      {
        feature: "Fluxos de Trabalho Automatizados",
        description: "Reduza tarefas manuais e otimize interações com clientes com fluxos de trabalho pré-construídos.",
      },
      {
        feature: "Análises Básicas",
        description:
          "Acompanhe métricas chave como volume de chat e engajamento do usuário para melhorar sua estratégia.",
      },
      {
        feature: "Suporte Multicanal Limitado",
        description: "Gerencie interações básicas com clientes através do WhatsApp e Webchat.",
      },
    ],
    mostPopular: false,
    enterprise: false,
  },
  {
    title: "INICIAL",
    description: "Aumente o Suporte ao Cliente",
    image: <Image src={Starter} alt="Inicial" height={125} quality={100} />,
    priceAnual: 2750, // Assumindo preço anual é 12 * preço mensal
    priceMounthly: 250,
    instalationPrice: 350,
    features: [
      {
        feature: "Colaboração Multi-Agentes",
        description: "Atribua chats e colabore com sua equipe para resolver problemas mais rapidamente.",
      },
      {
        feature: "Análises Avançadas",
        description:
          "Obtenha insights mais profundos sobre o comportamento do cliente com relatórios detalhados e visualização de dados.",
      },
      {
        feature: "Roteamento e Automação de Chat",
        description: "Encaminhe chats para o agente certo com base em habilidades e automatize tarefas repetitivas.",
      },
    ],
    mostPopular: true,
    enterprise: false,
  },
  {
    title: "PROFISSIONAL",
    description: "Solução Poderosa para Negócios em Crescimento",
    image: <Image src={Professional} alt="Profissional" height={125} quality={100} />,
    priceAnual: 8250, // Assumindo preço anual é 12 * preço mensal - 1 mês grátis
    priceMounthly: 750,
    instalationPrice: 350,
    features: [
      {
        feature: "Chatbots Customizáveis",
        description:
          "Crie chatbots adaptados às suas necessidades para responder perguntas frequentes, capturar leads e qualificar prospectos.",
      },
      {
        feature: "Integrações & APIs",
        description: "Conecte-se ao seu CRM, ferramentas de automação de marketing e outras aplicações comerciais.",
      },
      {
        feature: "Segurança e Conformidade Avançadas",
        description: "Garanta segurança de dados com recursos adicionais de segurança e certificações de conformidade.",
      },
    ],
    mostPopular: false,
    enterprise: false,
  },
  {
    title: "CORPORATIVO",
    description: "Suporte de Alto Volume para Necessidades Empresariais",
    image: <Image src={Business} alt="Corporativo" height={125} quality={100} />,
    priceAnual: null, // Preço sob consulta
    priceMounthly: null, // Preço sob consulta
    instalationPrice: null, // Preço sob consulta
    features: [
      {
        feature: "Gestão de Conta Dedicada",
        description: "Receba suporte personalizado e orientação de nossa equipe para otimizar sua estratégia de chat.",
      },
      {
        feature: "Escalabilidade de Nível Empresarial",
        description: "Lide com altos volumes de chat com facilidade com nossa infraestrutura robusta.",
      },
      {
        feature: "Acordos de Nível de Serviço Personalizados e Suporte",
        description: "Defina acordos de nível de serviço e obtenha suporte prioritário para questões críticas.",
      },
    ],
    mostPopular: false,
    enterprise: true,
  },
]
const PlanCard = ({
  title,
  description,
  image,
  priceAnual,
  priceMounthly,
  features,
  mostPopular,
  instalationPrice,
  enterprise,
}: PlanCardProps) => {
  return (
    <Card
      shadow="sm"
      isPressable
      onClick={() => {
        window.parent.location.href = "/contact"
      }}
      className={`overflow-visible bg-white transition 
      duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:text-blue-950 hover:shadow-lg dark:bg-[var(--color-background)] dark:text-white
      ${mostPopular && "border-2 border-[var(--color-highlight)] dark:border-[var(--dark-color-primary)]"} `}
    >
      {mostPopular && (
        <CardHeader className="relative flex items-center justify-center space-x-2 p-0">
          <div className="text-md absolute -top-4 rounded-full bg-[var(--color-highlight)] px-4 py-1 font-bold uppercase text-[var(--color-primary)] dark:bg-[var(--dark-color-primary)] dark:text-white">
            Mais popular
          </div>
        </CardHeader>
      )}
      <CardBody
        className="mt-0 flex w-full flex-col items-center justify-between overflow-visible p-6 pb-0"
        style={{
          marginTop: "0.75rem",
        }}
      >
        <div className="flex h-[275px] flex-col items-center justify-center space-y-2">
          <div className="flex h-full flex-col items-center justify-center space-y-1">
            <h3 className="mb-2 text-2xl font-bold dark:text-white">{title}</h3>
            <p className="font-md m-0 text-center text-gray-500 dark:text-gray-400">{description}</p>
          </div>
          {image}
        </div>

        <div className="flex h-[175px] flex-col items-center justify-center space-y-2 px-4">
          {enterprise ? (
            <>
              <Button href="/contact" as={"a"} className="w-full text-lg" variant="bordered">
                Entre em contato
              </Button>

              <div className="flex items-center justify-center text-center">
                <div className="text-md font-bold dark:text-white">Preço fixo por contrato com pagamento anual</div>
              </div>

              <Button
                href="/contact"
                as={"a"}
                variant="light"
                className="flex items-center gap-2 text-gray-500 hover:text-[var(--color-primary)] dark:text-gray-400 dark:hover:text-[var(--dark-color-primary)]"
              >
                <p>Saiba mais</p>
                <IoIosArrowForward />
              </Button>
            </>
          ) : (
            <>
              {priceAnual && priceAnual > 0 ? (
                <>
                  <div>
                    <div className="flex justify-center space-x-1">
                      <div className="text-sm font-bold text-gray-500 dark:text-gray-400">R$</div>
                      <div className="self-end text-4xl font-bold dark:text-white">{(priceAnual / 12).toFixed(0)}</div>
                      <div className="self-end text-gray-500 dark:text-gray-400">/mês</div>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="text-sm font-light dark:text-white">Pagos anualmente</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center space-x-2">
                    <div className="text-lg font-bold dark:text-white">ou R$ {priceMounthly} por més</div>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <div className="text-6xl font-bold dark:text-white">Grátis!</div>
                </div>
              )}
            </>
          )}
        </div>
        {instalationPrice && instalationPrice > 0 && (
          <div className="flex items-center justify-center space-x-2 text-center">
            <div className="text-xs dark:text-white">Valor único de instação de R$ {instalationPrice}</div>
          </div>
        )}
        <Divider orientation="horizontal" className="mb-0 mt-2" />
      </CardBody>
      <CardFooter className="flex w-full flex-col items-center justify-center space-y-6 bg-white p-6 dark:bg-[var(--color-background)]">
        <ul className="mb-4 h-full text-gray-500 dark:text-gray-400">
          {title !== "FREE" ? (
            <li className="flex items-center justify-start space-x-2 font-semibold dark:text-white">
              <CiCircleCheck className="min-w-[20px] max-w-[20px] text-[var(--color-primary)]" />
              <div>Todos os recursos do plano anterior</div>
            </li>
          ) : (
            <li className="flex items-center justify-start space-x-2 font-semibold dark:text-white">
              <CiCircleCheck className="min-w-[20px] max-w-[20px] text-[var(--color-primary)]" />
              <div>Recursos Básicos</div>
            </li>
          )}

          {features.map((feature, index) => (
            <Tooltip
              content={feature.description}
              placement="top"
              key={feature.feature + index}
              className="pointer-events-none max-w-[300px]"
            >
              <li className="flex items-center justify-start space-x-2 font-semibold dark:text-white">
                <CiCircleCheck className="min-w-[20px] max-w-[20px] text-[var(--color-primary)]" />
                <div>{feature.feature}</div>
              </li>
            </Tooltip>
          ))}
        </ul>
      </CardFooter>
    </Card>
  )
}

export const OnlyFreePlanCard = () => {
  return (
    <>
      {plans[0] && (
        <PlanCard
          title={plans[0].title}
          description={plans[0].description}
          image={plans[0].image}
          priceAnual={plans[0].priceAnual}
          priceMounthly={plans[0].priceMounthly}
          instalationPrice={plans[0].instalationPrice}
          features={plans[0].features}
          mostPopular={plans[0].mostPopular}
          enterprise={plans[0].enterprise}
        />
      )}
    </>
  )
}

export const PlansContainer = () => {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4" id="plans-container">
      {plans.map((plan, index) => (
        <PlanCard key={index} {...plan} />
      ))}
    </div>
  )
}

export const ComparePlans = ({ defaultOpen = false }: { defaultOpen?: boolean }) => {
  const columns = [
    { key: "feature", label: "Recursos" },
    { key: "free", label: "Grátis" },
    { key: "starter", label: "Inicial" },
    { key: "professional", label: "Profissional" },
    { key: "business", label: "Corporativo" },
  ]

  const rows = [
    { key: "1", feature: "Atendimento Automatizado", free: "✓", starter: "✓", professional: "✓", business: "✓" },
    { key: "2", feature: "Analises Básicas", free: "✓", starter: "✓", professional: "✓", business: "✓" },
    { key: "3", feature: "Suporte Multi-Canal Limitado", free: "✓", starter: "✓", professional: "✓", business: "✓" },
    { key: "4", feature: "Colaboração Multi-Agente", free: "✗", starter: "✓", professional: "✓", business: "✓" },
    { key: "5", feature: "Analises Avançadas", free: "✗", starter: "✓", professional: "✓", business: "✓" },
    { key: "6", feature: "Roteamento e Automação de Chat", free: "✗", starter: "✓", professional: "✓", business: "✓" },
    { key: "7", feature: "Chatbots Personalizados", free: "✗", starter: "✗", professional: "✓", business: "✓" },
    { key: "8", feature: "Integrações & APIs", free: "✗", starter: "✗", professional: "✓", business: "✓" },
    {
      key: "9",
      feature: "Segurança e Conformidade Avançadas",
      free: "✗",
      starter: "✗",
      professional: "✓",
      business: "✓",
    },
    {
      key: "10",
      feature: "Gerenciamento de Conta Dedicado",
      free: "✗",
      starter: "✗",
      professional: "✗",
      business: "✓",
    },
  ]

  return (
    <>
      <Accordion variant="shadow" defaultExpandedKeys={defaultOpen ? ["1"] : []}>
        <AccordionItem key="1" aria-label="Compare os Planos" title="Compare os Planos">
          <Table aria-label="Compare Plans" removeWrapper className="mb-4">
            <TableHeader>
              {columns.map((column) => (
                <TableColumn key={column.key}>{column.label}</TableColumn>
              ))}
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow className="hover:bg-gray-100 dark:hover:bg-gray-800 " key={row.key}>
                  {(columnKey) => <TableCell>{getKeyValue(row, columnKey)}</TableCell>}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </AccordionItem>
      </Accordion>
      <div className="flex items-center justify-center space-x-2">
        <span className="text-lg font-light text-[var(--color-highlight)]">Quer saber mais sobre os planos?</span>
        <Button href="/contact" variant="solid" size="lg" className="text-[var(--color-primary)]">
          Veja mais detalhes
        </Button>
      </div>
    </>
  )
}
