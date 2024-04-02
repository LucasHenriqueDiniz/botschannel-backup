import { Avatar, AvatarGroup, Button, Link, Spacer } from "@nextui-org/react"
import { PlansContainer } from "components/Plans/Plans"
import SubTitle from "components/Text/Subtitle"
import Title from "components/Text/Title"
import Ondulado from "components/Wave/Ondulado"
import links from "public/links"
import { IoIosArrowForward } from "react-icons/io"
import DetailedPlanTable from "./components/DetailedPlanTable"
import FAQ from "./components/FAQ"
import Image from "next/image"
import businessBot from "public/avatars/business-bot.webp"
import normalBot from "public/avatars/normal-bot.webp"

import {
  AnalyticsRows,
  DefaultColumns,
  FundamentalsRows,
  IntegrationsRows,
  PricingRows,
  ProductEducationAndSupportRows,
  SecurityAndComplianceRows,
} from "./components/tablesContent"
import StartTrialButton from "./components/StartTrialButton"
import LinhaOndulada from "components/Wave/LinhaOndulada"

const PricingPage = () => {
  return (
    <section className="blob-container min-h-screen w-full bg-[var(--color-primary)] dark:bg-[var(--color-background)]">
      <div className="blob" />
      <div className="container mx-auto flex flex-col items-center justify-center space-y-8 py-20">
        <Title mode="highlight">
          Goal-oriented pricing <br /> that scales with you
        </Title>
        <SubTitle>
          Teste o Bots Channel <strong>gratuitamente</strong> com nosso plano gratuito. <br /> Escolha o plano que
          melhor se adapta às suas necessidades.
        </SubTitle>
        <PlansContainer />
        <div className="text-center text-lg text-white">
          Já é nosso cliente? {/* @TODO - Colocar link de plano da plataforma */}
          <Link href={links.platform} className="flex items-center text-[var(--color-highlight)]">
            View your subscription details <IoIosArrowForward />
          </Link>
        </div>
        <DetailedPlanTable columns={DefaultColumns} rows={PricingRows} title="Pricing" />
        <DetailedPlanTable columns={DefaultColumns} rows={FundamentalsRows} title="Fundamentals" />
        <DetailedPlanTable columns={DefaultColumns} rows={IntegrationsRows} title="Integrations" />
        <DetailedPlanTable columns={DefaultColumns} rows={AnalyticsRows} title="Analytics" />
        <DetailedPlanTable
          columns={DefaultColumns}
          rows={ProductEducationAndSupportRows}
          title="Product Education & Support"
        />
        <DetailedPlanTable columns={DefaultColumns} rows={SecurityAndComplianceRows} title="Security & Compliance" />
        <LinhaOndulada color="var(--color-highlight)" />

        <Title mode="dark">Frequently Asked Questions</Title>
        <FAQ />
        <div className="flex w-full flex-col items-center justify-center gap-4">
          <AvatarGroup size="lg" isBordered>
            <Avatar src={normalBot.src} />
            <Avatar src={businessBot.src} />
            <Avatar src={normalBot.src} />
            <Avatar src={businessBot.src} />
          </AvatarGroup>
          <h3 className="text-5xl font-bold text-white">Still have more questions?</h3>
          <p className="text-center text-2xl font-extralight text-white">
            Contact our BotsChannel Experts <br /> to get your questions answered.
          </p>
          <Button
            href={links.contact}
            className="p-4 text-lg text-black duration-300 ease-in-out hover:bg-[var(--color-highlight)] hover:text-white hover:shadow-2xl "
            variant="shadow"
            size="lg"
          >
            Contact us
          </Button>
        </div>
      </div>
      <Ondulado color="var(--color-highlight)" rotate />
      <div className="flex w-full flex-col items-center bg-gradient-to-b from-[var(--color-highlight)] to-[var(--color-highlight-secondary)] p-8 text-center text-lg text-white">
        <h3 className="mb-1 text-3xl font-bold text-black">Ready to get started?</h3>
        <p className="mb-4 max-w-[350px] text-black">
          Start your today with our free plan. If you have any questions, we are here to help.
        </p>
        <StartTrialButton />
      </div>
      <Ondulado color="var(--color-highlight-secondary)" />
      <Spacer y={24} />
    </section>
  )
}

export default PricingPage
