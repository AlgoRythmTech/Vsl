import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function BookDemoPage() {
    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                        Schedule Your Demo
                    </h1>
                    <p className="mt-6 text-lg text-muted-foreground">
                        Discover how Horizon Labs can revolutionize your development workflow. Fill out the form below, and our team will be in touch to schedule a personalized demo.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <Card className="w-full">
                        <CardHeader>
                            <CardTitle className="font-headline">Tell Us About Yourself</CardTitle>
                            <CardDescription>This will help us tailor the demo to your needs.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <form className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="first-name">First Name</Label>
                                        <Input id="first-name" placeholder="Ada" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="last-name">Last Name</Label>
                                        <Input id="last-name" placeholder="Lovelace" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Work Email</Label>
                                    <Input id="email" type="email" placeholder="ada@example.com" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="organization">Organization</Label>
                                    <Input id="organization" placeholder="Your Company" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="use-case">What are you hoping to build?</Label>
                                    <Textarea id="use-case" placeholder="Describe your project or use case..." />
                                </div>
                                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Submit Request</Button>
                            </form>
                        </CardContent>
                    </Card>

                    <div className="bg-white rounded-xl shadow-lg h-[650px]">
                        {/* Placeholder for Calendly or other calendar integration */}
                        <div className="p-8 h-full flex flex-col items-center justify-center text-center">
                            <h2 className="font-headline text-2xl font-bold text-foreground">Or, Pick a Time Directly</h2>
                            <p className="mt-4 text-muted-foreground">Our calendar integration is loading. If it doesn't appear, please use the form, and we'll contact you to schedule.</p>
                            <div className="mt-8 w-full h-full flex items-center justify-center bg-muted rounded-lg animate-pulse">
                                <p className="text-muted-foreground">Calendar Loading...</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
