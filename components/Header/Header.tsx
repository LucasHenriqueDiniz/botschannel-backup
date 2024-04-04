"use client"
import {
  Button,
  Link,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@nextui-org/react"
import Image from "next/image"
import { useState } from "react"
import Logo from "../../public/logo/bots-channel-logo.svg"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const headerItems = [
    { name: "Pricing", href: "/plans" }, // Assuming /plans exists
    { name: "Product", href: "/chatbot-demo" }, // all product pages
    { name: "Integrations", href: "#", roll: true }, // all integrations pages
    { name: "Resources", href: "#", roll: true, disabled: true }, // all resources pages
  ]

  function rollToItem(ID: string) {
    if (window.location.pathname !== "/") {
      window.location.href = "/"
      setTimeout(() => {
        rollToItem(ID)
      }, 500)
    }
    const element = document.getElementById(ID)
    if (element) {
      // move rpara o item e um pouco masi acima
      window.scrollTo({
        top: element.offsetTop - 150,
        behavior: "smooth",
      })
    }
  }

  const menuItems = [
    { name: "Profile", href: "#" },
    { name: "Dashboard", href: "#" },
    { name: "Activity", href: "#" },
    { name: "Analytics", href: "#" },
    { name: "System", href: "#" },
    { name: "Deployments", href: "#" },
    { name: "My Settings", href: "#" },
    { name: "Team Settings", href: "#" },
    { name: "Help & Feedback", href: "#" },
  ]

  return (
    <Navbar onMenuOpenChange={setIsMenuOpen} className="bg-[var(--color-background-50)] text-white shadow-md">
      <NavbarContent>
        <NavbarMenuToggle aria-label={isMenuOpen ? "Close menu" : "Open menu"} className="sm:hidden" />
        <NavbarBrand>
          <Link href="/" className="gap-2">
            <Image src={Logo} alt="Bots Channel" width={40} height={40} />
            <p className="text-lg font-bold text-inherit">
              <span className="text-[var(--color-highlight)]">Bots</span> Channel
            </p>
          </Link>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden gap-4 sm:flex" justify="center">
        {headerItems.map((item, index) => (
          <NavbarItem key={`${item.name}-${index}`} className="cursor-pointer">
            {item.roll ? (
              <Link onClick={() => rollToItem(item.name.toLowerCase())}>{item.name}</Link>
            ) : (
              <Link isDisabled={item.disabled ?? false} href={item.href}>
                {item.name}
              </Link>
            )}
          </NavbarItem>
        ))}
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem>
          <Button href="/plans" variant="solid" className="bg-[var(--color-highlight)] hover:text-white" size="lg">
            Get Started
          </Button>
        </NavbarItem>
      </NavbarContent>
      <NavbarMenu>
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <Link
              color={index === 2 ? "primary" : index === menuItems.length - 1 ? "danger" : "foreground"}
              className="w-full"
              href={item.href ?? "#"}
              size="lg"
            >
              {item.name}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  )
}

export default Header
