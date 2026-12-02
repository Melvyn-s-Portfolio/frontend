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
import { glassVariants } from "@/components/ui/glass"

const navItems = [
  { label: "Ask Me", href: "#ask-me" },
  { label: "Project", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certification", href: "#certification" },
  { label: "Contact", href: "#contact" },
]

export function NavigationMenuDemo() {
  return (
    <header className="fixed inset-x-4 top-4 z-50">
      <NavigationMenu
        className={cn(
          glassVariants({ variant: "ios" }),
          "w-full max-w-none justify-center rounded-full px-8 py-3"
        )}
      >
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
