import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

const blogPosts = [
    {
        title: "The Future of Development is AI-Assisted",
        description: "Explore how AI is reshaping the software development lifecycle and what it means for your team.",
        date: "October 26, 2023",
        author: "Sri Aasrith Souri Kompella",
        image: "https://picsum.photos/seed/blog1/600/400",
        href: "#"
    },
    {
        title: "Building Secure and Scalable Backends with BaaS",
        description: "A deep dive into how Backend-as-a-Service can accelerate your time to market without compromising on security.",
        date: "October 20, 2023",
        author: "AlgoRythm Team",
        image: "https://picsum.photos/seed/blog2/600/400",
        href: "#"
    },
    {
        title: "Introduction to Agentic AI",
        description: "What are AI agents, and how can they be leveraged to build the next generation of intelligent applications?",
        date: "October 15, 2023",
        author: "AlgoRythm Team",
        image: "https://picsum.photos/seed/blog3/600/400",
        href: "#"
    },
];

export default function BlogPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    From the Blog
                </h1>
                <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Insights, news, and best practices from the team at AlgoRythm.
                </p>
            </div>

            <div className="mt-20">
                <p className="text-center text-muted-foreground">No blog posts yet. Check back soon!</p>
            </div>
        </div>
    );
}
