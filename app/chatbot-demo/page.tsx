"use client"
import SubTitle from "components/Text/Subtitle" // Assuming SubTitle component exists
import Title from "components/Text/Title" // Assuming Title component exists
import LinhaOndulada from "components/Wave/LinhaOndulada"
import EtapasCards from "./components/EtapasCards"
import WhyUs from "./components/WhyUs"
import VideoSection from "./components/videoSection"
import { useEffect } from "react"

const ChatBotDemo = () => {
  //@ TODO: find a better way to change the footer color
  useEffect(() => {
    const footer = document.getElementById("footer")
    if (footer) {
      footer.style.backgroundColor = "white"
    }
  }, [])
  return (
    <>
      <section className="max-w-screen w-full overflow-hidden">
        <div className="container mx-auto flex flex-col items-center justify-center space-y-8 pb-10 pt-20">
          <Title>Veja o Bots Channel em ação</Title>
          <SubTitle mode="main">
            Aprenda como o Bots Channel <br /> pode ajudar a sua empresa a crescer.
          </SubTitle>
        </div>
      </section>
      <VideoSection />

      <section className="max-w-screen w-full overflow-hidden">
        <div className="container mx-auto flex flex-col items-center justify-center space-y-8 pb-10 pt-20">
          <Title>Por que escolher o Bots Channel?</Title>
          <SubTitle mode="main">
            Comece sua avaliação gratuita hoje e veja como o Bots Channel pode ajudar você a crescer.
          </SubTitle>
        </div>
        <WhyUs />
      </section>
      <div className="container mx-auto flex flex-col items-center justify-center space-y-8 pb-10 pt-20">
        <LinhaOndulada color="var(--color-highlight)" />
      </div>
      <section className="max-w-screen w-full overflow-hidden">
        <div className="container mx-auto flex flex-col items-center justify-center space-y-8 pb-5 pt-10">
          <Title>Pronto para começar?</Title>
          <SubTitle mode="main">
            Não importa qual etapa do seu negócio
            <br /> o Bots Channel pode te ajudar
          </SubTitle>
        </div>
        <EtapasCards />
      </section>
    </>
  )
}

export default ChatBotDemo
