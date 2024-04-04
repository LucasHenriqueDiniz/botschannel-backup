"use client"
import { Button, Divider, Link, Tooltip } from "@nextui-org/react"
import Image from "next/image"
import { RxDiscordLogo } from "react-icons/rx"
import { SlSocialGithub, SlSocialLinkedin } from "react-icons/sl"
import Wave from "components/Wave/Wave"
import Icon from "public/icon/logo-outline.webp"
import links from "public/links"

const SocialMediaButton = ({
  href,
  children,
  tooltip,
}: {
  href: string
  children: React.ReactNode
  tooltip: string
}) => {
  return (
    <Tooltip
      content={tooltip}
      placement="top"
      className="flex items-center justify-center rounded-full bg-[var(--color-primary)] text-white"
    >
      <Button
        className="flex items-center justify-center rounded-full bg-[var(--color-primary)] p-0 text-xl text-white"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        variant="solid"
        isIconOnly
      >
        {children}
      </Button>
    </Tooltip>
  )
}

const Footer = () => {
  const GetCurrentYear = new Date().getFullYear()

  const handleClick = (event: any) => {
    console.log(event)
  }

  return (
    <>
      <Wave cor2="var(--color-quaternary)" cor1="var(--color-quinary)" reflect waveContainerId="footer" />

      <footer className="bg-[var(--color-quinary)] p-6 pt-0 text-gray-700 dark:text-gray-300">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="flex flex-col items-start justify-start gap-2">
              <h4 className="mb-2 text-lg font-bold">Product</h4>
              <Link href="/plans">Pricing</Link>
              <Link href="/chatbot-demo" onClick={handleClick}>
                Product Demo
              </Link>
              <Link href="/product">Visual Builder</Link>
              <Link isDisabled href="/product">
                Dynamic Responses
              </Link>
              <Link isDisabled href="/product">
                Artificial Intelligence
              </Link>
              <Link isDisabled href="/product">
                Analytics
              </Link>
            </div>
            <div className="flex flex-col items-start justify-start gap-2">
              <h4 className="mb-2 text-lg font-bold">Solutions</h4>
              <Link isDisabled href="/solutions">
                Marketing
              </Link>
              <Link isDisabled href="/solutions">
                Customer Support
              </Link>
              <Link isDisabled href="/solutions">
                Sales
              </Link>
              <Tooltip content="In development" placement="top">
                <Link className="cursor-not-allowed" href="#">
                  Education
                </Link>
              </Tooltip>
            </div>
            <div className="flex flex-col items-start justify-start gap-2">
              <h4 className="mb-2 text-lg font-bold">Resources</h4>
              <Link href="/resources">Help Center</Link>
              <Link href="/resources">API & Developers</Link>
              <Link isDisabled href="/resources">
                ChatBot Academy
              </Link>
              <Link isDisabled href="/resources">
                Blog
              </Link>
              <Link isDisabled href="/resources">
                Chatbot Best Practices
              </Link>
            </div>
            <div className="flex flex-col items-start justify-start gap-2">
              <h4 className="mb-2 text-lg font-bold">Company</h4>
              <Tooltip content="In development" placement="top">
                <Link className="cursor-not-allowed" href="#">
                  About Us
                </Link>
              </Tooltip>
              <Link isDisabled href="/company">
                Partner Program
              </Link>
              <Link isDisabled href="/company">
                Press
              </Link>
              <Tooltip content="In development" placement="top">
                <Link className="cursor-not-allowed" href="#">
                  Careers
                </Link>
              </Tooltip>
              <Link isDisabled href="/company">
                LiveChat Incubator
              </Link>
            </div>
          </div>
          <Divider className="my-4" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <p className="text-md font-bold">Start today for free!</p>
              <Button href="/plans" variant="solid" className="rounded-full bg-[var(--color-primary)] text-white">
                Get Started
              </Button>
            </div>
            <div className="flex gap-2">
              <SocialMediaButton href={links.github} tooltip="GitHub">
                <SlSocialGithub />
              </SocialMediaButton>
              <SocialMediaButton href={links.linkedin} tooltip="LinkedIn">
                <SlSocialLinkedin />
              </SocialMediaButton>
              <SocialMediaButton href={links.discord} tooltip="Discord">
                <RxDiscordLogo />
              </SocialMediaButton>
              <SocialMediaButton href={links.platform} tooltip="Bots Channel - Platform">
                <Image src={Icon} alt="Bots Channel" width={30} />
              </SocialMediaButton>
            </div>
          </div>
          <Divider className="my-4" />
          <div className="space-y-2 text-sm font-light">
            <p className=" font-normal">© {GetCurrentYear} Bots Channel. All rights reserved.</p>
            <p>
              We use cookies and similar technologies to enhance your interactions with our website and Services,
              including when you reach out to us on chat. This comprises traffic analysis, delivering personalized
              content, and supporting our marketing efforts. By accessing our website, interacting with our Services,
              you agree to let us and our partners employ cookies and related technologies on your computer or devices.
              Click the Cookies Policy to check how you can control the use of cookies through your device. To
              understand how we process your data, including through cookies, and interactions with us, please read our
              Privacy Policy.
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
