"use client"

import Link from "next/link"
import { cn } from "cn"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

const navItems = [
  { label: "Ask Me", href: "#ask-me" },
  { label: "Experience", href: "#experience" },
  { label: "Project", href: "#projects" },
  { label: "Certification", href: "#certification" },
  { label: "Contact", href: "#contact" },
]

export function NavigationMenuDemo() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <NavigationMenu className="w-full max-w-none justify-center rounded-none bg-white px-8 py-3">
        <NavigationMenuList className="flex-wrap gap-4 text-black">
          {navItems.map((item) => (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuLink
                render={<Link href={item.href} />}
                className={cn(
                  navigationMenuTriggerStyle(),
                  "relative h-11 rounded-none bg-transparent px-4 text-lg text-black hover:bg-transparent hover:text-black focus:bg-transparent focus:text-black after:absolute after:right-4 after:bottom-1 after:left-4 after:h-0.5 after:origin-left after:scale-x-0 after:bg-black after:transition-transform after:duration-200 hover:after:scale-x-100"
                )}
              >
                {item.label}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  )
}
