import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { BrainCircuit, Code, Layers, ShieldCheck, Workflow, Zap } from "lucide-react";

const features = [
    {
      icon: <BrainCircuit className="h-8 w-8 mb-4 text-accent" />,
      title: 'AI Assisted Development',
      description: 'Supercharge your development with an AI partner that writes code, generates tests, and helps you debug. Reduce development time and focus on building great features.',
    },
    {
      icon: <Layers className="h-8 w-8 mb-4 text-accent" />,
      title: 'Backend-as-a-Service (BaaS) & APIs',
      description: 'Get a complete backend with auto-generated REST and GraphQL APIs, a managed database, authentication, and file storage. Focus on your frontend, we handle the rest.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 mb-4 text-accent" />,
      title: 'Integrated DevSecOps & SRE',
      description: 'Embed security and reliability into your workflow. Our platform automates security scanning, performance monitoring, and compliance checks, ensuring your application is production-ready.',
    },
    {
      icon: <Zap className="h-8 w-8 mb-4 text-accent" />,
      title: 'Agentic AI & Multi-model Gateway',
      description: 'Design and deploy sophisticated AI agents that can reason, plan, and execute complex workflows. Our gateway provides seamless access to a variety of foundation models.',
    },
    {
      icon: <Workflow className="h-8 w-8 mb-4 text-accent" />,
      title: 'Powerful Automations',
      description: 'Automate everything from API generation to deployment pipelines with simple, declarative configurations. Let our platform handle the repetitive tasks so you can innovate.',
    },
     {
      icon: <Code className="h-8 w-8 mb-4 text-accent" />,
      title: 'Intelligent Workspaces',
      description: 'Spin up pre-configured, cloud-based development environments in seconds. Our workspaces adapt to your needs, providing all the tools and dependencies required for your project.',
    },
  ];

export default function Home() {
    const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image-1');
    const demoGraphic = PlaceHolderImages.find(p => p.id === 'demo-graphic');

    return (
    <div>
        <section className="py-24 sm:py-32 md:py-40 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 md:px-6 text-center">
                 <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
                    {siteConfig.description}
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
                    AlgoRythm provides a comprehensive suite of tools designed to help you build, deploy, and scale applications faster and more securely than ever before.
                </p>
                <div className="mt-10 flex justify-center gap-4">
                    <Button asChild size="lg">
                        <Link href="/book-demo">Book a Demo</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                        <Link href="/contact">Contact Sales</Link>
                    </Button>
                </div>
            </div>
        </section>

        {heroImage && (
            <section className="container mx-auto px-4 md:px-6 -mt-16">
                 <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    width={2432}
                    height={1442}
                    className="rounded-xl shadow-lg object-cover w-full aspect-[16/9]"
                    data-ai-hint={heroImage.imageHint}
                    />
            </section>
        )}

        <section className="py-24 sm:py-32">
             <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <p className="text-base font-semibold leading-7 text-accent font-headline">Features</p>
                    <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        Accelerate Your Entire Development Lifecycle
                    </h2>
                    <p className="mt-6 text-lg text-muted-foreground">
                       From AI-assisted coding to automated deployments, our platform is built to make you more productive.
                    </p>
                </div>

                <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => (
                         <div key={feature.title} className="text-center">
                            {feature.icon}
                            <h3 className="font-headline text-xl font-bold">{feature.title}</h3>
                            <p className="mt-2 text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        <section className="bg-gray-50 dark:bg-gray-900 py-24 sm:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            Interactive Demos
                        </h2>
                         <p className="mt-6 text-lg text-muted-foreground">
                           Experience the power of AlgoRythm firsthand. Explore our interactive demos to see how our AI can accelerate your workflow, from generating code to answering complex questions with cited sources.
                        </p>
                        <div className="mt-8 flex gap-4">
                            <Button asChild size="lg">
                                <Link href="/demos">View Demos</Link>
                            </Button>
                        </div>
                    </div>
                     {demoGraphic && (
                        <Image
                            src={demoGraphic.imageUrl}
                            alt={demoGraphic.description}
                            width={1024}
                            height={768}
                            className="rounded-xl shadow-lg"
                            data-ai-hint={demoGraphic.imageHint}
                        />
                    )}
                </div>
            </div>
        </section>

    </div>
  );
}
