"use client"
import { Button, Card, CardBody, CardFooter, Image } from "@nextui-org/react"
import { BsDot } from "react-icons/bs"
import { CiCircleCheck } from "react-icons/ci"

interface PlanCardProps {
  title: string
  features: string[]
  call: string
  icon: React.ReactNode
}

const MainCard = ({ title, features, call, icon }: PlanCardProps) => {
  return (
    <Card
      shadow="sm"
      isPressable
      onPress={() => console.log("item pressed")}
      className="transform space-y-8 bg-white p-8 transition
      duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:text-blue-950 hover:shadow-lg dark:bg-[var(--color-background)] dark:text-white
      "
    >
      <CardBody className="flex w-full flex-col items-center justify-center space-y-8 overflow-visible p-0">
        <div className="flex min-h-[64px] w-16 items-center justify-center rounded-full bg-[var(--color-primary)] text-3xl text-white dark:bg-[var(--color-primary)]">
          {icon}
        </div>
        <h3 className="mb-4 text-4xl font-bold dark:text-white">{title}</h3>

        <ul className="mb-4 h-full text-gray-500 dark:text-gray-400">
          {features.map((feature) => (
            <li key={feature} className="flex items-center justify-start space-x-2 font-semibold dark:text-white">
              <CiCircleCheck className="min-w-[20px] max-w-[20px] text-[var(--color-primary)]" />
              <div>{feature}</div>
            </li>
          ))}
        </ul>
        <CardFooter>
          <Button className="w-full" onClick={() => console.log("button clicked")} as={"a"}>
            {call}
          </Button>
        </CardFooter>
      </CardBody>
    </Card>
  )
}

export default MainCard
