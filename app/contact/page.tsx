import Title from "components/Text/Title"
import LinhaOndulada from "components/Wave/LinhaOndulada"
import Ondulado from "components/Wave/Ondulado"
import React from "react"

const ContactPage: React.FC = () => {
  return (
    <div className="container mx-auto my-8 flex min-h-[75vh] flex-col items-center justify-center gap-8">
      <LinhaOndulada color="var(--color-highlight)" />
      <Title mode="highlight">Entre em contato</Title>
      <div className="flex items-center space-x-2">
        <hr className="w-12 border-b-1 border-[var(--color-quinary)]" />
        <span className="text-center text-2xl font-light text-[var(--color-quinary)]">Email</span>
        <hr className="w-12 border-b-1 border-[var(--color-quinary)]" />
      </div>
      <a
        className="text-lg font-bold text-[var(--color-highlight)] hover:underline"
        href="mailto:contato@botschannel.com, lucas@botschannel.com, gabriel@botschannel.com?subject=Gostaria de saber mais sobre o serviço de chatbots"
      >
        contato@botschannel.com
      </a>
      <div className="flex items-center justify-center space-x-2">
        <hr className="w-12 border-b-1 border-[var(--color-quinary)]" />
        <span className="text-center text-2xl font-light text-[var(--color-quinary)]">Telefone</span>
        <hr className="border-[var(--color-quinary] w-12 border-b-1" />
      </div>
      <a className="text-lg font-bold text-[var(--color-highlight)] hover:underline" href="tel:+5551984518706">
        +55 51 98451-8706
      </a>
      <LinhaOndulada color="var(--color-highlight)" />
    </div>
  )
}

export default ContactPage
