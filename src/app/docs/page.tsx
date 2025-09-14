import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DocsPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Documentation
                </h1>
                <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Explore our comprehensive guides and API references to get the most out of Horizon Labs.
                </p>
                <div className="mt-8">
                    <p className="text-muted-foreground">This page will be auto-generated from Markdown files and an OpenAPI specification.</p>
                    <Button asChild className="mt-4">
                        <Link href="#">View on GitHub</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
