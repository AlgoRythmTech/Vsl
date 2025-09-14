import { siteConfig } from "@/config/site";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { BrainCircuit, Code, Layers, ShieldCheck, Workflow, Zap } from "lucide-react";


const team = [
    {
        name: "Sri Aasrith Souri Kompella",
        role: "CEO & Founder",
        avatar: "https://picsum.photos/seed/ceo/128/128",
        description: "Visionary leader with a passion for building intelligent systems that solve real-world problems. Aasrith drives the company's strategic direction and product innovation.",
        dataAiHint: "man portrait"
    },
];

const values = [
    {
        icon: <BrainCircuit className="h-8 w-8 mb-4 text-accent" />,
        title: 'Innovation',
        description: 'We are driven by a relentless pursuit of innovation, constantly exploring new frontiers in AI and software development to deliver cutting-edge solutions.',
    },
    {
        icon: <ShieldCheck className="h-8 w-8 mb-4 text-accent" />,
        title: 'Integrity',
        description: 'We operate with the highest ethical standards, ensuring transparency, security, and trust are at the core of everything we build.',
    },
    {
        icon: <Layers className="h-8 w-8 mb-4 text-accent" />,
        title: 'Impact',
        description: 'Our goal is to create meaningful impact for our clients, empowering them to achieve their goals faster and more efficiently through our technology.',
    }
];

export default function AboutPage() {
    const aboutHero = PlaceHolderImages.find(img => img.id === 'about-hero');

    return (
        <div>
            <section className="py-24 sm:py-32 bg-gray-50 dark:bg-gray-900">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center">
                        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                            About AlgoRythm Tech
                        </h1>
                        <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
                           We are a team of researchers, engineers, and innovators dedicated to pushing the boundaries of what's possible with Artificial Intelligence. Our mission is to build enterprise-ready tools that make AI accessible, safe, and transformative for every organization.
                        </p>
                    </div>
                </div>
            </section>
            
            {aboutHero && (
                <section className="container mx-auto px-4 md:px-6 -mt-16">
                     <Image
                        src={aboutHero.imageUrl}
                        alt={aboutHero.description}
                        width={1200}
                        height={400}
                        className="rounded-xl shadow-lg object-cover w-full aspect-[3/1]"
                        data-ai-hint={aboutHero.imageHint}
                        />
                </section>
            )}

            <section className="py-24 sm:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <p className="text-base font-semibold leading-7 text-accent font-headline">Our Values</p>
                        <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            The Principles That Drive Us
                        </h2>
                    </div>
                    <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 text-center sm:mt-20 lg:max-w-none lg:grid-cols-3">
                       {values.map((value) => (
                           <div key={value.title}>
                               {value.icon}
                               <h3 className="font-headline text-xl font-bold">{value.title}</h3>
                               <p className="mt-2 text-muted-foreground">{value.description}</p>
                           </div>
                       ))}
                    </div>
                </div>
            </section>

             <section className="bg-gray-50 dark:bg-gray-900 py-24 sm:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            Meet Our Leadership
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
                                    className="rounded-full mb-4"
                                    data-ai-hint={member.dataAiHint}
                                />
                                <h3 className="font-headline text-xl font-bold">{member.name}</h3>
                                <p className="text-accent font-semibold">{member.role}</p>
                                <p className="mt-2 text-muted-foreground">{member.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
