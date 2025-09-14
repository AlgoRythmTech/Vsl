
export type SiteConfig = typeof siteConfig

export const siteConfig = {
  name: "AlgoRythm",
  description:
    "An AI-native application development platform to build, train, and deploy enterprise-grade AI applications.",
  url: "https://horizon.algorythm.tech",
  mainNav: [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "About",
      href: "/about",
    },
    {
      title: "How It Works",
      href: "/how-it-works",
    },
    {
      title: "Interactive Demos",
      href: "/demos",
    },
    {
      title: "Request Demo",
      href: "mailto:helpdeskalgt@gmail.com",
    },
  ],
  footerNav: [
      {
        title: "Company",
        items: [
          { title: "About", href: "/about" },
          { title: "Contact", href: "/contact" },
          { title: "Careers", href: "/careers" },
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
          { title: "Interactive Demos", href: "/demos" },
          { title: "FAQ", href: "/faq" },
          { title: "How It Works", href: "/how-it-works" },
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
