"use client"
import { Button } from "@nextui-org/react"

const StartTrialButton = () => {
  return (
    <Button
      onClick={() => {
        window.scrollTo(0, 250)
      }}
      variant="solid"
      size="lg"
      className="p-4 text-lg text-black duration-300 ease-in-out hover:bg-[var(--color-primary)] hover:text-white hover:shadow-2xl active:scale-95 active:bg-[var(--color-primary)] active:text-white active:shadow-2xl"
    >
      Começar teste gratuito
    </Button>
  )
}

export default StartTrialButton
