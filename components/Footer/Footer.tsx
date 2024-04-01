"use client"
import { Spacer, Divider, Link, Button } from "@nextui-org/react"
import { FaFacebookSquare, FaTwitterSquare, FaLinkedin } from "react-icons/fa"

const SocialMediaButton = ({ href, children }: { href: string; children: React.ReactNode }) => {
  return (
    <Button
      className="rounded-full bg-[var(--color-primary)] p-0 text-xl text-white"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      variant="solid"
      isIconOnly
    >
      {children}
    </Button>
  )
}

const Footer = () => {
  const GetCurrentYear = new Date().getFullYear()

  return (
    <footer className="bg-[var(--color-quinary)] p-6 pt-0 text-gray-700 dark:text-gray-300">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="tems-start flex flex-col justify-center gap-2">
            <h4 className="mb-2 text-lg font-bold">Product</h4>
            <Link href="/product">Product Demo</Link>
            <Link href="/product">Visual Builder</Link>
            <Link href="/product">Dynamic Responses</Link>
            <Link href="/product">Artificial Intelligence</Link>
            <Link href="/product">Analytics</Link>
          </div>
          <div className="flex flex-col items-start justify-center gap-2">
            <h4 className="mb-2 text-lg font-bold">Solutions</h4>
            <Link href="/solutions">Marketing</Link>
            <Link href="/solutions">Customer Support</Link>
            <Link href="/solutions">Sales</Link>
            <Link href="/solutions">Education</Link>
          </div>
          <div className="tems-start flex flex-col justify-center gap-2">
            <h4 className="mb-2 text-lg font-bold">Resources</h4>
            <Link href="/resources">Help Center</Link>
            <Link href="/resources">API & Developers</Link>
            <Link href="/resources">ChatBot Academy</Link>
            <Link href="/resources">Blog</Link>
            <Link href="/resources">Chatbot Best Practices</Link>
          </div>
          <div className="tems-start flex flex-col justify-center gap-2">
            <h4 className="mb-2 text-lg font-bold">Company</h4>
            <Link href="/company">About Us</Link>
            <Link href="/company">Partner Program</Link>
            <Link href="/company">Press</Link>
            <Link href="/company">Careers</Link>
            <Link href="/company">LiveChat Incubator</Link>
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
            <SocialMediaButton href="https://www.facebook.com">
              <FaFacebookSquare />
            </SocialMediaButton>
            <SocialMediaButton href="https://www.twitter.com">
              <FaTwitterSquare />
            </SocialMediaButton>
            <SocialMediaButton href="https://www.linkedin.com">
              <FaLinkedin />
            </SocialMediaButton>
          </div>
        </div>
        <Divider className="my-4" />
        <div className="text-sm font-light">
          <p className=" font-normal">© {GetCurrentYear} Bots Channel. All rights reserved.</p>
          <p>
            We use cookies and similar technologies to enhance your interactions with our website and Services,
            including when you reach out to us on chat. This comprises traffic analysis, delivering personalized
            content, and supporting our marketing efforts. By accessing our website, interacting with our Services, you
            agree to let us and our partners employ cookies and related technologies on your computer or devices. Click
            the Cookies Policy to check how you can control the use of cookies through your device. To understand how we
            process your data, including through cookies, and interactions with us, please read our Privacy Policy.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
