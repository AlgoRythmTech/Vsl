import { BrainCircuit, Code, Layers, ShieldCheck, Workflow, Zap } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const allFeatures = [
    {
      icon: <BrainCircuit className="h-8 w-8 mb-4 text-accent" />,
      title: 'AI Assisted Development',
      description: 'Supercharge your development with an AI partner that writes code, generates tests, and helps you debug. Reduce development time and focus on building great features.',
    },
    {
      icon: <Code className="h-8 w-8 mb-4 text-accent" />,
      title: 'Intelligent Workspaces',
      description: 'Spin up pre-configured, cloud-based development environments in seconds. Our workspaces adapt to your needs, providing all the tools and dependencies required for your project.',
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
  ];

export default function FeaturesPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="text-center max-w-3xl mx-auto">
                <p className="text-base font-semibold leading-7 text-accent font-headline">Our Platform</p>
                <h1 className="mt-2 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Accelerate Your Entire Development Lifecycle
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">
                    Horizon Labs provides a comprehensive suite of tools designed to help you build, deploy, and scale applications faster and more securely than ever before.
                </p>
            </div>

            <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {allFeatures.map((feature) => (
                    <Card key={feature.title} className="flex flex-col">
                        <CardHeader>
                            {feature.icon}
                            <CardTitle className="font-headline">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground">{feature.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
