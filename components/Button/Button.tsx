"use client"
import { Button as NextButton, ButtonProps as NextButtonProps } from "@nextui-org/react"

interface ButtonProps {
  children: React.ReactNode
  buttonProps?: NextButtonProps
  className?: string
}

const Button = ({ children, buttonProps, className }: ButtonProps) => {
  return (
    <NextButton {...buttonProps} className={className}>
      {children}
    </NextButton>
  )
}

export default Button
