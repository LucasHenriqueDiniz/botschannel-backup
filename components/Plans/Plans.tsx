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
  enterprice: boolean
}

const plans = [
  {
    title: "FREE",
    description: "Get Started with Powerful Automation",
    image: <Image src={Free} alt="Free" height={125} quality={100} />,
    priceAnual: 0,
    priceMounthly: 0,
    instalationPrice: 350,
    features: [
      {
        feature: "Automated Workflows",
        description: "Reduce manual tasks and streamline customer interactions with pre-built workflows.",
      },
      {
        feature: "Basic Analytics",
        description: "Track key metrics like chat volume and user engagement to improve your strategy.",
      },
      {
        feature: "Limited Multi-Channel Support",
        description: "Manage basic customer interactions through WhatsApp and Webchat.",
      },
    ],
    mostPopular: false,
    enterprice: false,
  },
  {
    title: "STARTER",
    description: "Scale Up Your Customer Support",
    image: <Image src={Starter} alt="Starter" height={125} quality={100} />,
    priceAnual: 2750, // Assuming annual price is 12 * monthly price
    priceMounthly: 250,
    instalationPrice: 350,
    features: [
      {
        feature: "Multi-Agent Collaboration",
        description: "Seamlessly assign chats and collaborate with your team to resolve issues faster.",
      },
      {
        feature: "Advanced Analytics",
        description: "Gain deeper insights into customer behavior with detailed reporting and data visualization.",
      },
      {
        feature: "Chat Routing & Automation",
        description: "Route chats to the right agent based on skills and automate repetitive tasks.",
      },
    ],
    mostPopular: true,
    enterprice: false,
  },
  {
    title: "PROFESSIONAL",
    description: "Powerhouse Solution for Growing Businesses",
    image: <Image src={Professional} alt="Professional" height={125} quality={100} />,
    priceAnual: 8250, // Assuming annual price is 12 * monthly price - 1 month free
    priceMounthly: 750,
    instalationPrice: 350,
    features: [
      {
        feature: "Customizable Chatbots",
        description: "Build chatbots tailored to your needs to answer FAQs, collect leads, and qualify prospects.",
      },
      {
        feature: "Integrations & APIs",
        description: "Connect with your CRM, marketing automation tools, and other business applications.",
      },
      {
        feature: "Advanced Security & Compliance",
        description: "Ensure data security with additional security features and compliance certifications.",
      },
    ],
    mostPopular: false,
    enterprice: false,
  },
  {
    title: "BUSINESS",
    description: "High-Volume Support for Enterprise Needs",
    image: <Image src={Business} alt="Business" height={125} quality={100} />,
    priceAnual: null, // Price on request
    priceMounthly: null, // Price on request
    instalationPrice: null, // Price on request'
    features: [
      {
        feature: "Dedicated Account Management",
        description: "Receive personalized support and guidance from our team to optimize your chat strategy.",
      },
      {
        feature: "Enterprise-Grade Scalability",
        description: "Handle high chat volumes seamlessly with our robust infrastructure.",
      },
      {
        feature: "Custom SLAs & Support",
        description: "Define service level agreements and get priority support for critical issues.",
      },
    ],
    mostPopular: false,
    enterprice: true,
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
  enterprice,
}: PlanCardProps) => {
  return (
    <Card
      shadow="sm"
      isPressable
      onPress={() => console.log("item pressed")}
      className={`overflow-visible bg-white transition 
      duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:text-blue-950 hover:shadow-lg dark:bg-[var(--color-background)] dark:text-white
      ${mostPopular && "border-2 border-[var(--color-highlight)] dark:border-[var(--dark-color-primary)]"} `}
    >
      {mostPopular && (
        <CardHeader className="relative flex items-center justify-center space-x-2 p-0">
          <div className="text-md absolute -top-4 rounded-full bg-[var(--color-highlight)] px-4 py-1 font-bold uppercase text-[var(--color-primary)] dark:bg-[var(--dark-color-primary)] dark:text-white">
            Most Popular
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
          {enterprice ? (
            <>
              <Button
                onClick={() => console.log("button clicked")}
                as={"a"}
                className="w-full text-lg"
                variant="bordered"
              >
                Contact Us
              </Button>

              <div className="flex items-center justify-center text-center">
                <div className="text-md font-bold dark:text-white">Fixed-price contract with annual billing</div>
              </div>

              <Button
                onClick={() => console.log("button clicked")}
                as={"a"}
                variant="light"
                className="flex items-center gap-2 text-gray-500 hover:text-[var(--color-primary)] dark:text-gray-400 dark:hover:text-[var(--dark-color-primary)]"
              >
                <p>Learn more</p>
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
                      <div className="text-sm font-light dark:text-white">billing annually</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center space-x-2">
                    <div className="text-lg font-bold dark:text-white">or R$ {priceMounthly} monthly</div>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <div className="text-6xl font-bold dark:text-white">FREE!</div>
                </div>
              )}
            </>
          )}
        </div>
        {instalationPrice && instalationPrice > 0 && (
          <div className="flex items-center justify-center space-x-2 text-center">
            <div className="text-xs dark:text-white">One-time installation fee of R$ {instalationPrice}</div>
          </div>
        )}
        <Divider orientation="horizontal" className="mb-0 mt-2" />
      </CardBody>
      <CardFooter className="flex w-full flex-col items-center justify-center space-y-6 bg-white p-6 dark:bg-[var(--color-background)]">
        <ul className="mb-4 h-full text-gray-500 dark:text-gray-400">
          {title !== "FREE" ? (
            <li className="flex items-center justify-start space-x-2 font-semibold dark:text-white">
              <CiCircleCheck className="min-w-[20px] max-w-[20px] text-[var(--color-primary)]" />
              <div>All features from the previous plan</div>
            </li>
          ) : (
            <li className="flex items-center justify-start space-x-2 font-semibold dark:text-white">
              <CiCircleCheck className="min-w-[20px] max-w-[20px] text-[var(--color-primary)]" />
              <div>Basic features</div>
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
          enterprice={plans[0].enterprice}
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
    { key: "feature", label: "Feature" },
    { key: "free", label: "Free" },
    { key: "starter", label: "Starter" },
    { key: "professional", label: "Professional" },
    { key: "business", label: "Business" },
  ]

  const rows = [
    { key: "1", feature: "Automated Workflows", free: "✓", starter: "✓", professional: "✓", business: "✓" },
    { key: "2", feature: "Basic Analytics", free: "✓", starter: "✓", professional: "✓", business: "✓" },
    { key: "3", feature: "Limited Multi-Channel Support", free: "✓", starter: "✓", professional: "✓", business: "✓" },
    { key: "4", feature: "Multi-Agent Collaboration", free: "✗", starter: "✓", professional: "✓", business: "✓" },
    { key: "5", feature: "Advanced Analytics", free: "✗", starter: "✓", professional: "✓", business: "✓" },
    { key: "6", feature: "Chat Routing & Automation", free: "✗", starter: "✓", professional: "✓", business: "✓" },
    { key: "7", feature: "Customizable Chatbots", free: "✗", starter: "✗", professional: "✓", business: "✓" },
    { key: "8", feature: "Integrations & APIs", free: "✗", starter: "✗", professional: "✓", business: "✓" },
    { key: "9", feature: "Advanced Security & Compliance", free: "✗", starter: "✗", professional: "✓", business: "✓" },
    { key: "10", feature: "Dedicated Account Management", free: "✗", starter: "✗", professional: "✗", business: "✓" },
    { key: "11", feature: "Enterprise-Grade Scalability", free: "✗", starter: "✗", professional: "✗", business: "✓" },
    { key: "12", feature: "Custom SLAs & Support", free: "✗", starter: "✗", professional: "✗", business: "✓" },
  ]

  return (
    <Accordion variant="shadow" defaultExpandedKeys={defaultOpen ? ["1"] : []}>
      <AccordionItem key="1" aria-label="Compare Plans" title="Compare Plans">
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
  )
}
