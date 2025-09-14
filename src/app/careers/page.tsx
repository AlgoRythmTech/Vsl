import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function CareersPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Join Our Team
                </h1>
                <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                    We're building the future of AI-powered software development. If you are passionate about AI, developer tools, and building world-class products, we'd love to hear from you.
                </p>
                <div className="mt-10">
                    <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                        <Link href="#">View Open Positions</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
