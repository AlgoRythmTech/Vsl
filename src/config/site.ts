export type SiteConfig = typeof siteConfig

export const siteConfig = {
  name: "AlgoRythm",
  description:
    "Enterprise-ready AI tools to design, train, deploy, and maintain production applications — faster, safer, and auditable.",
  url: "https://horizon.algorythm.tech",
  mainNav: [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "Features",
      href: "/features",
    },
    {
      title: "Pricing",
      href: "/pricing",
    },
    {
      title: "Demos",
      href: "/demos",
    },
    {
      title: "About",
      href: "/about",
    }
  ],
  footerNav: [
      {
        title: "Company",
        items: [
          { title: "Careers", href: "/careers" },
          { title: "Contact", href: "/contact" },
          { title: "About", href: "/about" },
        ],
      },
      {
        title: "Legal",
        items: [
          { title: "Privacy Policy", href: "/privacy" },
          { title: "Terms of Service", href: "/terms" },
        ],
      },
      {
        title: "Resources",
        items: [
          { title: "FAQ", href: "/faq" },
          { title: "Docs", href: "/docs" },
        ],
      }
  ],
  links: {
    twitter: "https://twitter.com/shadcn",
    github: "https://github.com/shadcn/ui",
  },
  contact: {
    email: "helpdeskalgt@gmail.com",
    secondary_email: "missionastraea@algorythmtech.in",
  },
}
