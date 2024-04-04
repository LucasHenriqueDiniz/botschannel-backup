"use client"
import { Link, Button as NextButton, ButtonProps as NextButtonProps } from "@nextui-org/react"

interface ButtonProps {
  children: React.ReactNode
  buttonProps?: NextButtonProps
  className?: string
}

const Button = ({ children, className, ...buttonProps }: ButtonProps & NextButtonProps) => {
  return (
    <>
      {/* FInd a way to use the href from the btn */}
      <Link href={buttonProps.href ?? "#"}>
        <NextButton {...buttonProps} className={className} onClick={() => console.log(buttonProps.href)}>
          {children}
        </NextButton>
      </Link>
    </>
  )
}

export default Button
