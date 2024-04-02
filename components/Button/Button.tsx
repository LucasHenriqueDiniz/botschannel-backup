"use client"
import { Button as NextButton, ButtonProps as NextButtonProps } from "@nextui-org/react"

interface ButtonProps {
  children: React.ReactNode
  buttonProps?: NextButtonProps
  className?: string
  onClick?: () => void
}

const Button = ({ children, buttonProps, className, onClick }: ButtonProps) => {
  if (buttonProps && buttonProps.onClick) {
    buttonProps.onClick = onClick
  }
  return (
    <NextButton {...buttonProps} className={className} onClick={onClick ? onClick : () => {}}>
      {children}
    </NextButton>
  )
}

export default Button
