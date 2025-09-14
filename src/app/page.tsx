
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Cpu, FlaskConical, Scale, ShieldCheck, CheckCircle, ListChecks, Play, Target, Zap } from "lucide-react";
import { Icons } from "@/components/icons";

const modelLineup = [
    {
      icon: <Cpu className="h-8 w-8 text-primary" />,
      title: 'Supernova (25M USLM)',
      description: 'Ultra-small, lightweight, designed for phones, edge devices, and low-resource environments.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Horizon (750M SLM)',
      description: 'Small yet powerful model, optimized for chat, reasoning, and enterprise workflows.',
    },
    {
      icon: <Scale className="h-8 w-8 text-primary" />,
      title: 'Rythm Europa (9B LLM)',
      description: 'Our flagship large-scale foundation model, designed for scalable reasoning and multimodal expansion.',
    },
  ];

const howItWorks = [
    {
        step: 1,
        title: "Foundation Training",
        description: "We build our models from scratch with diverse, high-quality datasets to establish a strong, generalist baseline."
    },
    {
        step: 2,
        title: "Domain Fine-Tuning",
        description: "We train on specialized data for finance, healthcare, law, and more, pushing models to domain-level perfection."
    },
    {
        step: 3,
        title: "Validation & Benchmarking",
        description: "Our models undergo rigorous testing and benchmarking to ensure they meet industry-grade reliability and accuracy."
    },
    {
        step: 4,
        title: "Deployment",
        description: "We deliver our models via secure APIs, agentic frameworks, and scalable enterprise solutions."
    },
];

const workflowSteps = [
    {
        icon: <Target className="h-6 w-6 text-primary" />,
        title: "Define Goal",
        description: "Agent understands the end goal: 'Book a meeting and send a summary email.'",
    },
    {
        icon: <ListChecks className="h-6 w-6 text-primary" />,
        title: "Create Plan",
        description: "The agent breaks down the goal into a sequence of actionable steps.",
    },
    {
        icon: <Play className="h-6 w-6 text-primary" />,
        title: "Execute Steps",
        description: "The agent executes the plan, calling tools like `bookMeeting` and `sendEmail`.",
    },
    {
        icon: <CheckCircle className="h-6 w-6 text-primary" />,
        title: "Verify Outcome",
        description: "The agent confirms all steps were completed and reports back to the user.",
    }
];

export default function Home() {
    const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image-1');

    return (
    <div className="flex flex-col min-h-screen">
        <main className="flex-1">
            <section className="py-24 sm:py-32 md:py-40">
                <div className="container mx-auto px-4 md:px-6 text-center">
                     <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
                        {siteConfig.description}
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
                        AlgoRythm is the unified platform for building production-grade AI applications. From startups to Fortune 500s, developers use our tools to train, deploy, and scale their AI-native products.
                    </p>
                    <div className="mt-10 flex justify-center gap-4">
                        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            <Link href="/book-demo">Request a Demo</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline">
                            <Link href="/contact">Contact Sales</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {heroImage && (
                <section className="container mx-auto px-4 md:px-6 -mt-16">
                     <div className="relative shadow-2xl rounded-xl overflow-hidden">
                        <Image
                            src={heroImage.imageUrl}
                            alt={heroImage.description}
                            width={2432}
                            height={1442}
                            className="object-cover w-full aspect-[16/9]"
                            data-ai-hint={heroImage.imageHint}
                            priority
                            />
                        <div className="absolute inset-0 bg-black/50" />
                     </div>
                </section>
            )}

             <section className="py-24 sm:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                           Powerful Automation
                        </h2>
                        <p className="mt-6 text-lg text-muted-foreground">
                           Our platform automates complex workflows, from code generation to deployment. See how our agentic framework handles a multi-step task like booking a meeting and sending a summary email.
                        </p>
                    </div>
                    <div className="mt-16 max-w-4xl mx-auto p-8 rounded-xl shadow-2xl bg-muted/50 border border-border">
                        <div className="relative">
                            <div className="absolute left-1/2 top-3 bottom-3 w-0.5 bg-border -translate-x-1/2 hidden sm:block" aria-hidden="true"></div>
                            
                            <div className="grid sm:grid-cols-4 gap-y-10 sm:gap-y-0 sm:gap-x-8 text-center">
                                {workflowSteps.map((step) => (
                                    <div key={step.title} className="relative flex flex-col items-center">
                                        <div className="relative">
                                            <div className="w-12 h-12 rounded-full bg-background border-2 border-primary/50 flex items-center justify-center text-xl font-bold ring-8 ring-muted/50 z-10">
                                                {step.icon}
                                            </div>
                                        </div>
                                        <h3 className="font-headline text-lg font-bold mt-4">{step.title}</h3>
                                        <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                     <div className="mt-12 text-center">
                        <Button asChild size="lg" variant="outline">
                            <Link href="/demos/agent-workflow">
                                See Full Workflow <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            <section className="py-24 sm:py-32">
                 <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto">
                        <p className="text-base font-semibold leading-7 text-primary font-headline">Our Models</p>
                        <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            Intelligence, Engineered from the Ground Up
                        </h2>
                        <p className="mt-6 text-lg text-muted-foreground">
                           We don’t just wrap APIs. AlgoRythm Tech builds, trains, and fine-tunes its own powerful AI models in India, designed for precision, efficiency, and trust.
                        </p>
                    </div>

                    <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {modelLineup.map((feature) => (
                             <div key={feature.title} className="text-left bg-card p-6 rounded-lg border">
                                {feature.icon}
                                <h3 className="font-headline text-xl font-bold mt-4">{feature.title}</h3>
                                <p className="mt-2 text-muted-foreground">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            <section className="py-24 sm:py-32 bg-muted/20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto">
                        <p className="text-base font-semibold leading-7 text-primary font-headline">How We Work</p>
                        <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            From Raw Data to Real-World Impact
                        </h2>
                        <p className="mt-6 text-lg text-muted-foreground">
                           Our methodical process ensures that every model we ship is reliable, accurate, and ready for enterprise-scale challenges.
                        </p>
                    </div>
                     <div className="relative mt-20">
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" aria-hidden="true"></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
                            {howItWorks.map((item, index) => (
                                <div key={item.title} className={`relative flex items-start gap-6 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                                    <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold ring-8 ring-background ${index % 2 === 1 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                                        {item.step}
                                    </div>
                                    <div className={`${index % 2 === 1 ? 'md:text-right' : ''}`}>
                                        <h3 className="font-headline text-xl font-bold">{item.title}</h3>
                                        <p className="mt-2 text-muted-foreground">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="mt-16 text-center">
                        <Button asChild size="lg" variant="outline">
                            <Link href="/how-it-works">
                                Learn More About Our Process <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

             <section className="py-24 sm:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center">
                        <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                           How We’re Different
                        </h2>
                        <ul className="mt-8 max-w-4xl mx-auto grid md:grid-cols-2 gap-x-8 gap-y-4 text-left">
                            <li className="flex items-start gap-3">
                               <FlaskConical className="h-6 w-6 text-primary flex-shrink-0 mt-1" /> 
                               <div>
                                    <h3 className="font-semibold">Deep Engineering & Fine-Tuning</h3>
                                    <p className="text-muted-foreground text-sm">We engineer models AND fine-tune them for real-world use cases, ensuring domain-specific excellence.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                               <Zap className="h-6 w-6 text-primary flex-shrink-0 mt-1" /> 
                               <div>
                                    <h3 className="font-semibold">Efficient & Deployable Now</h3>
                                    <p className="text-muted-foreground text-sm">Our USLMs & SLMs prove you don’t need billions of parameters to create immediate business value.</p>
                                </div>
                            </li>
                             <li className="flex items-start gap-3">
                               <Scale className="h-6 w-6 text-primary flex-shrink-0 mt-1" /> 
                               <div>
                                    <h3 className="font-semibold">Scalable Global Challengers</h3>
                                    <p className="text-muted-foreground text-sm">Our flagship LLMs are built with efficiency and scalability in mind to compete on a global scale.</p>
                                </div>
                            </li>
                             <li className="flex items-start gap-3">
                               <ShieldCheck className="h-6 w-6 text-primary flex-shrink-0 mt-1" /> 
                               <div>
                                    <h3 className="font-semibold">Precision and Trust Over Scale</h3>
                                    <p className="text-muted-foreground text-sm">We believe in building AI that is reliable, auditable, and trustworthy, not just massive.</p>
                               </div>
                            </li>
                        </ul>
                        <div className="mt-12 flex justify-center">
                            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                                <Link href="/demos">
                                    Explore Interactive Demos <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    </div>
  );
}

    