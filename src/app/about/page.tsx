
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { BrainCircuit, Users, Goal, ShieldCheck, Scale, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const team = [
    {
        name: "Sri Aasrith Souri Kompella",
        role: "Founder & CEO",
        avatar: "/founder-photo.jpg",
        description: "At the age of 14, Aasrith founded AlgoRythm Tech with a powerful vision: to build the AI-native future. As a young, self-taught prodigy in artificial intelligence, he is driven by the belief that AI development should be accessible, powerful, and limitless. He is the chief architect behind the AlgoRythm platform, leading the charge to create tools that empower developers to build the next generation of intelligent applications.",
        dataAiHint: "man portrait"
    },
];

const values = [
    {
        icon: <Goal className="h-8 w-8 mb-4 text-primary" />,
        title: 'Mission-Driven',
        description: 'We are dedicated to empowering developers and organizations to build transformative AI applications that solve real-world problems.',
    },
    {
        icon: <BrainCircuit className="h-8 w-8 mb-4 text-primary" />,
        title: 'Innovation at the Core',
        description: 'We are relentless in our pursuit of innovation, pushing the boundaries of what\'s possible in AI to deliver a cutting-edge platform.',
    },
    {
        icon: <Users className="h-8 w-8 mb-4 text-primary" />,
        title: 'Developer-Obsessed',
        description: 'Our users are at the heart of everything we do. We build tools that developers love and that drive tangible business impact.',
    },
    {
        icon: <ShieldCheck className="h-8 w-8 mb-4 text-primary" />,
        title: 'Trust and Transparency',
        description: 'We are committed to the responsible development of AI, ensuring our platform is secure, reliable, and transparent.',
    }
];

export default function AboutPage() {
    const aboutHero = PlaceHolderImages.find(img => img.id === 'about-hero');

    return (
        <div className="bg-background">
            <section className="py-24 sm:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto">
                        <p className="text-base font-semibold leading-7 text-primary font-headline">Our Story</p>
                        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl mt-2">
                           Founded by a new generation of builder.
                        </h1>
                        <p className="mt-6 text-lg text-muted-foreground">
                           AlgoRythm Tech was born from the idea that the future of software is intelligent. Founded by a 14-year-old entrepreneur, our mission is to dismantle the barriers to AI development. We provide developers with the tools to create, deploy, and scale the next generation of world-changing applications, proving that a great idea knows no age.
                        </p>
                    </div>
                </div>
            </section>
            
            {aboutHero && (
                 <section className="container mx-auto px-4 md:px-6">
                     <div className="relative shadow-2xl rounded-xl overflow-hidden">
                        <Image
                            src={aboutHero.imageUrl}
                            alt={aboutHero.description}
                            width={1200}
                            height={400}
                            className="object-cover w-full aspect-[3/1]"
                            data-ai-hint={aboutHero.imageHint}
                            />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                     </div>
                </section>
            )}

            <section className="py-24 sm:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <p className="text-base font-semibold leading-7 text-primary font-headline">Our Values</p>
                        <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            The Principles That Guide Us
                        </h2>
                    </div>
                    <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-y-16 gap-x-8 text-center sm:mt-20 lg:max-w-none md:grid-cols-2 lg:grid-cols-4">
                       {values.map((value) => (
                           <div key={value.title} className="flex flex-col items-center">
                               {value.icon}
                               <h3 className="font-headline text-xl font-bold">{value.title}</h3>
                               <p className="mt-2 text-muted-foreground">{value.description}</p>
                           </div>
                       ))}
                    </div>
                </div>
            </section>

             <section className="bg-muted/50 py-24 sm:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="mx-auto max-w-2xl lg:text-center">
                         <p className="text-base font-semibold leading-7 text-primary font-headline">Leadership</p>
                        <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            Meet Our Founder
                        </h2>
                    </div>
                    <div className="mt-16 flex justify-center">
                        {team.map((member) => (
                            <div key={member.name} className="flex flex-col items-center text-center max-w-sm">
                                 <Image
                                    src={member.avatar}
                                    alt={member.name}
                                    width={128}
                                    height={128}
                                    className="rounded-full mb-4 shadow-lg border-2 border-primary object-cover"
                                    data-ai-hint={member.dataAiHint}
                                />
                                <h3 className="font-headline text-xl font-bold">{member.name}</h3>
                                <p className="text-primary font-semibold">{member.role}</p>
                                <p className="mt-4 text-muted-foreground">{member.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 sm:py-32">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Join Us On Our Mission</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        We are always looking for talented and passionate individuals to help us build the future of software. If you're excited by the potential of AI, we'd love to hear from you.
                    </p>
                    <div className="mt-8">
                        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            <Link href="/careers">View Open Roles</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    )
}
