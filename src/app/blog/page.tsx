import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

const blogPosts = [
    {
        title: "The Future of Development is AI-Assisted",
        description: "Explore how AI is reshaping the software development lifecycle and what it means for your team.",
        date: "October 26, 2023",
        author: "Jane Doe",
        image: "https://picsum.photos/seed/blog1/600/400"
    },
    {
        title: "Building Secure and Scalable Backends with BaaS",
        description: "A deep dive into how Backend-as-a-Service can accelerate your time to market without compromising on security.",
        date: "October 20, 2023",
        author: "John Smith",
        image: "https://picsum.photos/seed/blog2/600/400"
    },
    {
        title: "Introduction to Agentic AI",
        description: "What are AI agents, and how can they be leveraged to build the next generation of intelligent applications?",
        date: "October 15, 2023",
        author: "Sam Wilson",
        image: "https://picsum.photos/seed/blog3/600/400"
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
                    Insights, news, and best practices from the team at Horizon Labs.
                </p>
            </div>

            <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {blogPosts.map((post) => (
                    <Link href="#" key={post.title}>
                        <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-shadow">
                            <CardHeader className="p-0">
                                <Image src={post.image} alt={post.title} width={600} height={400} className="aspect-[3/2] object-cover" />
                            </CardHeader>
                            <CardContent className="flex-grow p-6">
                                <CardTitle className="font-headline text-xl">{post.title}</CardTitle>
                                <CardDescription className="mt-3">{post.description}</CardDescription>
                            </CardContent>
                            <CardFooter className="p-6 pt-0">
                                <p className="text-sm text-muted-foreground">{post.date} by {post.author}</p>
                            </CardFooter>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
