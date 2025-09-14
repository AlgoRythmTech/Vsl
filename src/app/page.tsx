
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { BrainCircuit, Code, Layers, ShieldCheck, Workflow, Zap, ArrowRight, Check } from "lucide-react";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";


const features = [
    {
      icon: <BrainCircuit className="h-8 w-8 text-primary" />,
      title: 'Build Intelligent Agents',
      description: 'Go beyond simple chatbots. Build, test, and deploy sophisticated AI agents that can reason, plan, and execute complex, multi-step tasks for you.',
    },
    {
      icon: <Layers className="h-8 w-8 text-primary" />,
      title: 'Fine-Tune Your Own Models',
      description: 'Train and fine-tune foundation models on your own data. Create highly-specialized AI solutions that are perfectly tailored to your unique use cases.',
    },
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Code Generation',
      description: 'Accelerate development with an AI partner that writes clean, production-ready code, generates tests, and helps you debug faster than ever before.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Scalable Infrastructure',
      description: 'Deploy your AI applications on a scalable and secure infrastructure. We handle the complexities of GPU/TPU management so you can focus on building.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Enterprise-Grade Security',
      description: 'Deploy with confidence. We provide robust security features, data privacy controls, and compliance tools to protect your applications and users.',
    },
     {
      icon: <Workflow className="h-8 w-8 text-primary" />,
      title: 'Seamless Integration',
      description: 'Connect your existing infrastructure and tools with our flexible APIs. AlgoRythm integrates smoothly into your current development workflow.',
    },
  ];

export default function Home() {
    const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image-1');
    const demoGraphic = PlaceHolderImages.find(p => p.id === 'demo-graphic');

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
                        <p className="text-base font-semibold leading-7 text-primary font-headline">What We Do</p>
                        <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            The Complete Platform for AI Innovation
                        </h2>
                        <p className="mt-6 text-lg text-muted-foreground">
                           Stop wrestling with fragmented tools. AlgoRythm brings together everything you need to ship AI products faster. Explore our interactive demos to see our platform in action.
                        </p>
                    </div>

                    <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => (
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
                    <div className="text-center">
                        <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                           Ready to build the future?
                        </h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                            Explore our interactive demos and see for yourself how AlgoRythm can accelerate your AI development.
                        </p>
                        <div className="mt-8 flex justify-center">
                            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                                <Link href="/demos">
                                    View Interactive Demos <ArrowRight className="ml-2 h-5 w-5" />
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
