import { siteConfig } from "@/config/site"
import { Icons } from "@/components/icons"
import Link from "next/link"
import Image from "next/image"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="dark:hidden">
                <Image src="/algorythm-logo.svg" alt="AlgoRythm Logo" width={32} height={32} />
              </div>
              <div className="hidden dark:block">
                <Image src="/algorythm-logo-dark.svg" alt="AlgoRythm Logo" width={32} height={32} />
              </div>
              <span className="font-bold text-lg font-headline">{siteConfig.name}</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex items-center space-x-4 mt-6">
              <a href={siteConfig.links.twitter} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
                <Icons.twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
                <Icons.github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="#" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
                <Icons.linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>

          {siteConfig.footerNav.map((section) => (
            <div key={section.title}>
              <h3 className="font-headline text-sm font-semibold uppercase tracking-wider text-foreground">{section.title}</h3>
              <ul className="mt-4 space-y-2">
                {section.items.map((item) => (
                  <li key={item.title}>
                    <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="mt-4 sm:mt-0">
            A project by{' '}
            <a href="https://github.com/AlgoRythmTech" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">AlgoRythm Tech</a>.
          </p>
        </div>
      </div>
    </footer>
  )
}
