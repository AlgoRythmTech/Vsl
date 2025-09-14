
import { CheckCircle, Beaker, GitBranch, Rocket } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const workflowSteps = [
    {
        icon: <Beaker className="h-10 w-10 text-primary" />,
        title: 'Step 1: Foundation Training',
        description: 'We build our models from the ground up, training them on diverse, high-quality datasets. This establishes a strong, generalist baseline with a broad understanding of language, reasoning, and world knowledge.',
        details: [
            "Curated data from web, books, and code.",
            "Focus on safety and factual accuracy.",
            "Establishes core reasoning capabilities."
        ]
    },
    {
        icon: <GitBranch className="h-10 w-10 text-primary" />,
        title: 'Step 2: Domain Fine-Tuning',
        description: 'We then specialize our models for specific industries like finance, healthcare, and law. By training on domain-specific data, we push the models to achieve expert-level performance and terminology.',
        details: [
            "Specialized datasets for each vertical.",
            "Collaboration with industry experts.",
            "Achieves high accuracy on niche tasks."
        ]
    },
    {
        icon: <CheckCircle className="h-10 w-10 text-primary" />,
        title: 'Step 3: Validation & Benchmarking',
        description: "Our models undergo rigorous, multi-faceted testing to ensure they meet the highest standards of reliability, safety, and accuracy. We use both industry-standard benchmarks and custom internal evaluations.",
        details: [
            "Performance on HELM, MMLU, etc.",
            "Red-teaming for safety and bias.",
            "Human evaluation for quality assessment."
        ]
    },
    {
        icon: <Rocket className="h-10 w-10 text-primary" />,
        title: 'Step 4: Deployment & Integration',
        description: 'Finally, we deliver our powerful models to you through secure, scalable APIs and agentic frameworks. Our platform makes it easy to integrate state-of-the-art AI into your enterprise applications.',
        details: [
            "High-throughput, low-latency APIs.",
            "Agentic frameworks for complex workflows.",
            "Enterprise-grade security and support."
        ]
    }
];

export default function HowItWorksPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="text-center max-w-3xl mx-auto">
                <p className="text-base font-semibold leading-7 text-primary font-headline">Our Process</p>
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    From Raw Data to Real-World Impact
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">
                    Our methodical process for building AI models ensures that everything we ship is reliable, accurate, and ready for enterprise-scale challenges. We combine cutting-edge research with disciplined engineering to create intelligence you can trust.
                </p>
            </div>

            <div className="mt-20 max-w-5xl mx-auto">
                <div className="relative">
                    {/* Vertical line for desktop */}
                    <div className="absolute left-1/2 top-8 bottom-8 w-px bg-border -translate-x-1/2 hidden md:block" aria-hidden="true"></div>
                    
                    <div className="space-y-16">
                        {workflowSteps.map((step, index) => (
                            <div key={step.title} className="relative group">
                                <div className="md:flex md:items-center md:gap-12">
                                    <div className={`flex-shrink-0 w-24 h-24 rounded-full bg-muted border-4 border-primary/30 flex items-center justify-center ring-8 ring-background z-10 mx-auto md:mx-0 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                                        {step.icon}
                                    </div>
                                    <div className={`mt-6 md:mt-0 flex-1 ${index % 2 === 1 ? 'md:text-right' : ''}`}>
                                        <h2 className="font-headline text-2xl font-bold text-primary">{step.title}</h2>
                                        <p className="mt-2 text-lg text-muted-foreground">{step.description}</p>
                                        <div className="mt-4 flex flex-col gap-2 items-start md:items-stretch">
                                            {step.details.map((detail) => (
                                                 <div key={detail} className={`flex items-center gap-2 ${index % 2 === 1 ? 'md:ml-auto' : ''}`}>
                                                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0"/>
                                                    <span className="text-muted-foreground">{detail}</span>
                                                 </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
