import Link from "next/link"

import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { MainNav } from "@/components/main-nav"
import { MobileNav } from "@/components/mobile-nav"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <MainNav />
        <MobileNav />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <p className="font-mono text-muted-foreground">&lt;/&gt;</p>
          <nav className="flex items-center space-x-2">
            <Link
              href="/book-demo"
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "hidden sm:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground"
              )}
            >
              Book a Demo
            </Link>
             <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "hidden sm:inline-flex"
              )}
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
