import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Code, FileText, ArrowRight, Bot } from "lucide-react";

const demos = [
    {
        icon: <Code className="h-8 w-8 text-primary" />,
        title: "Code Generation Sandbox",
        description: "Generate UI components and code snippets in real-time from natural language prompts. See how our AI can accelerate your development workflow.",
        href: "/demos/code-generation"
    },
    {
        icon: <FileText className="h-8 w-8 text-primary" />,
        title: "RAG / Knowledge Base Demo",
        description: "Upload a document and ask questions. Our platform uses Retrieval-Augmented Generation (RAG) to provide answers with cited sources.",
        href: "/demos/rag-provenance"
    },
    {
        icon: <Bot className="h-8 w-8 text-primary" />,
        title: "Agent Workflow Simulation",
        description: "Watch a step-by-step animation of an AI agent solving a task like booking a meeting and sending a summary email. See how agent stacks work.",
        href: "/demos/agent-workflow"
    }
];

export default function DemosPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="text-center max-w-3xl mx-auto">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Interactive Demos
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">
                    Experience the power of AlgoRythm firsthand. These demos are powered by live Genkit flows and use your Gemini API key to showcase generative AI capabilities.
                </p>
            </div>

            <div className="mt-20 max-w-5xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {demos.map((demo) => (
                    <Link href={demo.href} key={demo.title} className="block group">
                        <Card className="h-full flex flex-col justify-between hover:border-primary transition-colors">
                            <div>
                                <CardHeader>
                                    {demo.icon}
                                </CardHeader>
                                <CardContent>
                                    <CardTitle className="font-headline text-xl">{demo.title}</CardTitle>
                                    <CardDescription className="mt-2">{demo.description}</CardDescription>
                                </CardContent>
                            </div>
                            <div className="p-6 pt-0">
                                <div className="flex items-center text-primary font-semibold">
                                    Try Demo <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
