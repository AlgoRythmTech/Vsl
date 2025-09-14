import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { Mail, LifeBuoy, Building } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="text-center max-w-3xl mx-auto">
                <p className="text-base font-semibold leading-7 text-primary font-headline">Contact Us</p>
                <h1 className="mt-2 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Get in Touch
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">
                    We’d love to hear from you. Whether you have a question about features, pricing, or anything else, our team is ready to answer all your questions.
                </p>
            </div>

            <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <Card className="lg:col-span-2 border-primary/20 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-primary">Send us a message</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <form className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" placeholder="Your Name" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="you@example.com" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="subject">Subject</Label>
                                <Input id="subject" placeholder="Question about pricing" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="message">Message</Label>
                                <Textarea id="message" placeholder="Your message..." rows={5} />
                            </div>
                            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Send Message</Button>
                        </form>
                    </CardContent>
                </Card>

                <div className="space-y-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                           <div className="bg-primary/10 text-primary p-3 rounded-lg">
                             <Mail className="h-6 w-6" />
                           </div>
                           <div>
                            <CardTitle className="font-headline text-lg">Email Us</CardTitle>
                            <CardDescription>For general inquiries</CardDescription>
                           </div>
                        </CardHeader>
                        <CardContent>
                            <a href={`mailto:${siteConfig.contact.email}`} className="font-medium text-primary break-all">{siteConfig.contact.email}</a>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                           <div className="bg-primary/10 text-primary p-3 rounded-lg">
                             <LifeBuoy className="h-6 w-6" />
                           </div>
                           <div>
                            <CardTitle className="font-headline text-lg">Support</CardTitle>
                            <CardDescription>For technical assistance</CardDescription>
                           </div>
                        </CardHeader>
                        <CardContent>
                             <a href={`mailto:${siteConfig.contact.secondary_email}`} className="font-medium text-primary break-all">{siteConfig.contact.secondary_email}</a>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

    