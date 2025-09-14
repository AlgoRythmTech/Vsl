import Image from 'next/image';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  BrainCircuit,
  Code,
  Layers,
  ShieldCheck,
  Workflow,
  Rocket,
  Zap,
  Cpu
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Icons } from '@/components/icons';

const features = [
  {
    icon: <BrainCircuit className="h-8 w-8 text-accent" />,
    title: 'AI Assisted Development',
    description: 'Leverage our AI partner to generate code, write tests, and accelerate your development lifecycle from concept to production.',
    link: '#',
  },
  {
    icon: <Code className="h-8 w-8 text-accent" />,
    title: 'Intelligent Workspaces',
    description: 'Cloud-based, pre-configured development environments that adapt to your workflow, complete with all the tools you need.',
    link: '#',
  },
  {
    icon: <Layers className="h-8 w-8 text-accent" />,
    title: 'BaaS & APIs',
    description: 'A comprehensive backend-as-a-service with auto-generated APIs, databases, and authentication to power your applications.',
    link: '#',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-accent" />,
    title: 'DevSecOps & SRE',
    description: 'Automated security scanning, compliance checks, and site reliability engineering built into your deployment pipeline.',
    link: '#',
  },
  {
    icon: <Zap className="h-8 w-8 text-accent" />,
    title: 'Agentic AI & Multi-model Gateway',
    description: 'Build and deploy autonomous agents that can reason, plan, and execute complex tasks using our multi-model gateway.',
    link: '#',
  },
  {
    icon: <Workflow className="h-8 w-8 text-accent" />,
    title: 'Automations',
    description: 'Generate APIs, build CI/CD pipelines, and automate repetitive tasks with simple, natural language prompts.',
    link: '#',
  },
];

const valueProps = [
  {
    icon: <Rocket className="h-10 w-10" />,
    title: 'Production-Ready Apps',
    description:
      'Go from idea to scalable, enterprise-grade applications in record time. Our platform handles the heavy lifting, so you can focus on innovation.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10" />,
    title: 'Reduce Code Liability',
    description:
      'Generate secure, audited, and maintainable code. We enforce best practices, so you can deploy with confidence and reduce technical debt.',
  },
  {
    icon: <Cpu className="h-10 w-10" />,
    title: 'Optimized Developer Workflows',
    description:
      "Unify your team's workflow with AI-powered tools, from design and development to deployment and maintenance, all on one platform.",
  },
];

const howItWorks = [
  {
    icon: <BrainCircuit className="h-8 w-8" />,
    title: '1. Define',
    description: 'Describe your application requirements, data models, and business logic in natural language.',
  },
  {
    icon: <Code className="h-8 w-8" />,
    title: '2. Generate',
    description: 'Our AI engine generates the full application stack, from frontend components to backend APIs and database schemas.',
  },
  {
    icon: <Rocket className="h-8 w-8" />,
    title: '3. Deploy',
    description: 'Deploy your application to a scalable, secure, and fully managed infrastructure with a single command.',
  },
]

const testimonials = [
  {
    id: 1,
    name: 'Jane Doe',
    title: 'CEO, EchoLife',
    quote: 'Horizon Labs transformed our development process. We launched our new platform three months ahead of schedule, with a level of quality we couldn\'t have achieved otherwise.',
    avatar: PlaceHolderImages.find(img => img.id === 'customer-avatar-1'),
  },
  {
    id: 2,
    name: 'John Smith',
    title: 'CTO, Astraea',
    quote: 'The ability to generate secure and compliant code on the fly is a game-changer for us in the fintech space. Horizon Labs is an indispensable partner.',
    avatar: PlaceHolderImages.find(img => img.id === 'customer-avatar-2'),
  },
  {
    id: 3,
    name: 'Sam Wilson',
    title: 'Head of Innovation, TechCorp',
    quote: 'We use Horizon Labs to prototype and validate new ideas at lightning speed. The developer experience is second to none.',
    avatar: PlaceHolderImages.find(img => img.id === 'customer-avatar-3'),
  },
];

const faqs = [
  {
    question: 'What is Horizon Labs?',
    answer: 'Horizon Labs is an enterprise-grade AI platform that helps you design, build, and deploy production applications faster and more securely. It provides a suite of tools including AI-assisted development, backend-as-a-service, and automated DevOps.',
  },
  {
    question: 'Who is this platform for?',
    answer: 'Our platform is designed for enterprise development teams, startups, and individual developers who want to accelerate their workflow, reduce code liability, and build high-quality applications without compromising on security or scalability.',
  },
  {
    question: 'How does the AI code generation work?',
    answer: 'You provide a prompt in natural language describing your requirements, and our AI, powered by our custom-trained models, generates the code. All generated code is designed to be secure, efficient, and readable, following industry best practices.',
  },
  {
    question: 'Can I use my own infrastructure?',
    answer: 'Yes, while we offer a fully managed solution, you can also deploy the generated applications to your own infrastructure. We provide Terraform scripts and deployment guides for major cloud providers.',
  },
  {
    question: 'How does Horizon Labs ensure security?',
    answer: 'Security is at the core of our platform. We integrate security scanning (DevSecOps), data encryption, and role-based access control into every stage of the development lifecycle. Our AI is trained on secure coding practices to minimize vulnerabilities.',
  },
];

const partners = PlaceHolderImages.filter(img => img.id.startsWith('partner-logo'));

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image-1');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full py-24 md:py-32 lg:py-40 bg-gray-50 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,hsl(var(--primary))_0%,#003D66_50%,hsl(var(--accent))_100%)] opacity-10 dark:opacity-20"></div>
        <div className="container mx-auto px-4 md:px-6 text-center relative">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Horizon Labs — Your AI Research & Dev Partner
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
              Enterprise-ready AI tools to design, train, deploy, and maintain production applications — faster, safer, and auditable.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/book-demo"
                className={cn(buttonVariants({ size: 'lg' }), "bg-accent hover:bg-accent/90 text-accent-foreground")}
              >
                Book a Demo
              </Link>
              <Link
                href="#features"
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
              >
                See Features <span aria-hidden="true" className="ml-2">→</span>
              </Link>
            </div>
          </div>
          {heroImage && (
            <div className="mt-16 flow-root">
              <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={2432}
                  height={1442}
                  className="rounded-md shadow-2xl ring-1 ring-gray-900/10"
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Enterprise Ready Intro */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Enterprise Ready from Day One
            </h2>
            <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground">
              AlgoRythm Horizon Labs is built for the demands of modern enterprise environments. We provide the security, scalability, and auditability your business needs to innovate with confidence. Our platform integrates seamlessly with your existing workflows, empowering your team to build robust AI-powered applications without the operational overhead.
            </p>
          </div>
        </div>
      </section>

      {/* Why Build with Horizon Labs */}
      <section className="bg-gray-50 py-24 sm:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-2xl lg:text-center">
            <p className="text-base font-semibold leading-7 text-accent font-headline">Everything you need</p>
            <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why Build with Horizon Labs?
            </h2>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {valueProps.map((prop) => (
                <div key={prop.title} className="flex flex-col items-center text-center lg:items-start lg:text-left">
                  <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    {prop.icon}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold leading-7 text-foreground font-headline">{prop.title}</h3>
                  <p className="mt-2 text-base leading-7 text-muted-foreground">{prop.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 sm:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-2xl lg:text-center">
            <p className="text-base font-semibold leading-7 text-accent font-headline">Our Capabilities</p>
            <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              A Complete Toolkit for AI Application Development
            </h2>
          </div>
          <div className="mt-16">
            <Accordion type="single" collapsible className="w-full">
              {features.map((feature, index) => (
                <AccordionItem value={`item-${index}`} key={feature.title}>
                  <AccordionTrigger className="text-lg font-headline hover:no-underline">
                    <div className="flex items-center gap-4">
                      {feature.icon}
                      {feature.title}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="pl-12 pt-2 flex items-center justify-between">
                      <p className="text-base text-muted-foreground max-w-2xl">
                        {feature.description}
                      </p>
                       <Button variant="outline" asChild>
                        <Link href="/book-demo">Request Pilot</Link>
                       </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Built With / Partners */}
      <section className="bg-gray-50 py-24 sm:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-headline text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Trusted by the world’s most innovative companies
            </h2>
            <p className="mt-2 text-muted-foreground">Built with love at AlgoRythm Horizon Labs.</p>
          </div>
          <div className="mt-10">
            <Carousel
              opts={{
                align: 'start',
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {partners.map((partner, index) => (
                  <CarouselItem key={index} className="md:basis-1/4 lg:basis-1/6 flex items-center justify-center p-4">
                     <Image
                        src={partner.imageUrl}
                        alt={partner.description}
                        width={158}
                        height={48}
                        className="grayscale opacity-60 hover:opacity-100 transition-opacity"
                        data-ai-hint={partner.imageHint}
                      />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden lg:flex" />
              <CarouselNext className="hidden lg:flex" />
            </Carousel>
          </div>
        </div>
      </section>
      
      {/* How it works */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-2xl lg:text-center">
             <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              From Concept to Cloud in Three Steps
            </h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 text-center sm:mt-20 lg:max-w-none lg:grid-cols-3">
            {howItWorks.map((step) => (
              <Card key={step.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary text-primary-foreground mx-auto">
                    {step.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="text-lg font-semibold text-foreground font-headline">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Quotes */}
      <section className="bg-gray-50 py-24 sm:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="flex flex-col">
                <CardContent className="pt-6 flex-grow">
                  <p className="text-muted-foreground">“{testimonial.quote}”</p>
                </CardContent>
                <CardFooter className="mt-4 flex items-center gap-4">
                  {testimonial.avatar && (
                    <Image
                      src={testimonial.avatar.imageUrl}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="rounded-full"
                      data-ai-hint={testimonial.avatar.imageHint}
                    />
                  )}
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* FAQ */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center font-headline text-3xl font-bold leading-10 tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
            <div className="mt-10">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem value={`faq-${index}`} key={faq.question}>
                    <AccordionTrigger className="text-left font-headline text-lg">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section>
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative isolate overflow-hidden bg-primary px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
            <h2 className="mx-auto max-w-2xl font-headline text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Ready to build the future?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-foreground/80">
              Let's explore how Horizon Labs can accelerate your journey from idea to impact.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/book-demo"
                className="rounded-md bg-accent px-3.5 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm hover:bg-accent/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Book a Demo
              </Link>
              <Link href="/contact" className="text-sm font-semibold leading-6 text-primary-foreground">
                Contact Sales <span aria-hidden="true">→</span>
              </Link>
            </div>
            <svg
              viewBox="0 0 1024 1024"
              className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
              aria-hidden="true"
            >
              <circle cx={512} cy={512} r={512} fill="url(#gradient)" fillOpacity="0.7" />
              <defs>
                <radialGradient id="gradient">
                  <stop stopColor="#00C2B3" />
                  <stop offset={1} stopColor="#0B2140" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}
