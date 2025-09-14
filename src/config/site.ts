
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
      title: "Interactive Demos",
      href: "/demos",
    },
    {
      title: "Blog",
      href: "/blog",
    },
    {
      title: "Contact",
      href: "/contact",
    },
  ],
  footerNav: [
      {
        title: "Company",
        items: [
          { title: "About", href: "/about" },
          { title: "Blog", href: "/blog" },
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
