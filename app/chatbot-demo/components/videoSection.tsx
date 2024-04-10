"use client"
import { Button } from "@nextui-org/react"
import { motion } from "framer-motion"
import Image from "next/image"
import { useState } from "react"
import { FaPlay } from "react-icons/fa"
import { IoIosArrowDown } from "react-icons/io"
import { TfiWrite } from "react-icons/tfi"
import LinhaOndulada from "components/Wave/LinhaOndulada"
import { MehWave } from "components/Wave/SingleWave"
import VideoDecor from "public/misc/video-decor.svg" // New component for Doodles
import IncludeGurias from "public/parceiros/include.webp"
import HeroPoster from "public/videos/hero-poster.webp"

const VideoSection = () => {
  const [showTranscription, setShowTranscription] = useState(false)
  return (
    <>
      <section className="relative mt-16 bg-[var(--color-background)]">
        <MehWave color="var(--color-background)" bgColor="white" />
        <div className="relative mx-auto mb-8 mt-[-100px]">
          <Image
            src={VideoDecor}
            alt="Video Decor"
            className="absolute left-1/2 top-1/2 w-[75%] -translate-x-1/2 -translate-y-1/2"
          />
          <div className="relative text-center">
            <video
              className="relative mx-auto h-auto w-full max-w-[50rem] rounded-xl bg-black md:w-[50rem]"
              controls
              poster={HeroPoster.src}
            >
              <source src="public/videos/hero.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <span className="pointer absolute left-1/2 top-1/2 mx-auto -translate-x-1/2 -translate-y-1/2">
              <Button variant="solid" size="lg" className="pointer-events-none bg-[var(--color-primary)]" isIconOnly>
                <FaPlay color="white" />
              </Button>
            </span>
          </div>
          {/* Transcrisão do vídeo */}
          <div className="container mx-auto flex flex-col items-center justify-center space-y-8 pb-10 pt-20">
            <Button
              onClick={() => setShowTranscription(!showTranscription)}
              className="z-[999] bg-[var(--color-primary)] text-white"
            >
              {showTranscription ? "Ocultar Transcrição" : "Mostrar Transcrição"}
              <IoIosArrowDown className={`ml-2 ${showTranscription ? "rotate-180" : ""}`} />
            </Button>
            <motion.div
              className="mx-auto flex w-full max-w-[800px] flex-col items-center justify-center space-y-8 rounded-xl bg-white p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: showTranscription ? 1 : 0, height: showTranscription ? 250 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex w-full items-center justify-start space-x-4 px-6">
                <TfiWrite size={50} />
                <h3 className="max-w-2xl text-3xl font-light">Transcrição do vídeo</h3>
              </div>
              <p className="text-start text-gray-500">
                Olá, eu sou o Lucas CTO e CO-Founder do Bots Channel, e hoje eu vou te mostrar como você pode criar um
                chatbot de atendimento ao cliente gratuiamente. Vamos lá! Primeiro, acesse a nossa plataforma ou o nosso site
                e entre em contato conosco. Depois, você vai receber um e-mail com um link para a nossa plataforma. Clique
                nesse link e faça o login. Pronto! Agora você pode criar o seu chatbot de atendimento ao cliente. O chatbot 
                ja vem montado personalizado para o seu negócio de acordo com as informações que você nos passou. Você pode
                personalizar o chatbot como quiser e adicionar mais funcionalidades. E o melhor de tudo, usando o plano gratuito
                você pode testar o chatbot sem custo algum. Então, o que você está esperando? Crie o seu chatbot de atendimento
                ao cliente agora mesmo!
              </p>
            </motion.div>
          </div>
        </div>

        {/* Partners */}

        <div className="container mx-auto flex flex-col items-center justify-center space-y-8 pb-10">
          <div className="mb-4 h-fit w-full max-w-2xl">
            <LinhaOndulada color="#68AFFF" />
          </div>
          <h3 className="mb-0 mt-2 max-w-2xl text-center text-2xl font-light text-gray-300">
            Pessoas que confiam no Bots Channel
          </h3>
          <div className="mt-6 flex items-center justify-center space-x-4">
            <Image src={IncludeGurias.src} alt="Normal Bot" width={200} height={200} />
          </div>
        </div>
        <MehWave color="var(--color-background)" bgColor="white" rotate />
      </section>
    </>
  )
}

export default VideoSection
