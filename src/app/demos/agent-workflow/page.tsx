
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CheckCircle, ListChecks, Play, Target } from "lucide-react";

const workflowSteps = [
    {
        icon: <Target className="h-8 w-8 text-primary" />,
        title: "Define Goal",
        description: "The agent first understands the end goal from the user's prompt: 'Book a meeting and send a summary email.'",
        details: [
            "Identify key entities: 'meeting', 'summary email'.",
            "Establish success criteria: A calendar event is created and an email is sent."
        ]
    },
    {
        icon: <ListChecks className="h-8 w-8 text-primary" />,
        title: "Create Plan",
        description: "The agent breaks down the goal into a sequence of actionable steps.",
        details: [
            "1. Access calendar to find availability.",
            "2. Book a time slot using a 'bookMeeting' tool.",
            "3. Draft a summary email.",
            "4. Send the email using a 'sendEmail' tool."
        ]
    },
    {
        icon: <Play className="h-8 w-8 text-primary" />,
        title: "Execute Steps",
        description: "The agent executes the plan, calling tools and handling outputs at each stage.",
        details: [
            "Calling tool: bookMeeting(attendees, time).",
            "Tool returns: { success: true, eventId: '123' }.",
            "Calling tool: sendEmail(recipient, subject, body).",
            "Tool returns: { success: true, messageId: 'xyz' }."
        ]
    },
    {
        icon: <CheckCircle className="h-8 w-8 text-primary" />,
        title: "Verify Outcome",
        description: "The agent confirms that all steps were completed successfully and reports back to the user.",
        details: [
            "Confirm calendar event '123' exists.",
            "Confirm email 'xyz' was sent.",
            "Final response: 'The meeting has been booked and a summary email has been sent!'"
        ]
    }
];

export default function AgentWorkflowPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="text-center max-w-3xl mx-auto">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Agent Workflow Simulation
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">
                    This visualization demonstrates how an AI agent tackles a multi-step task. Here, the agent is asked to "Book a meeting and send a summary email." It defines the goal, creates a plan, executes the steps, and verifies the outcome.
                </p>
            </div>

            <div className="mt-12 max-w-4xl mx-auto">
                <div className="aspect-video bg-muted rounded-lg overflow-hidden border shadow-lg">
                    <video
                        src="/automation-video.mp4"
                        controls
                        className="w-full h-full object-cover"
                    >
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>

            <div className="mt-20 max-w-5xl mx-auto">
                <div className="relative">
                    <div className="absolute left-1/2 top-4 bottom-4 w-px bg-border -translate-x-1/2 hidden md:block" aria-hidden="true"></div>
                    
                    <div className="space-y-12 md:space-y-0 md:grid md:grid-cols-1 md:gap-y-16">
                        {workflowSteps.map((step, index) => (
                            <div key={step.title} className="relative group">
                                <div className="md:flex md:items-start md:gap-8">
                                    <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-muted border-2 border-primary/50 text-primary flex items-center justify-center text-2xl font-bold ring-8 ring-background z-10 mx-auto md:mx-0 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                                        {step.icon}
                                    </div>
                                    <div className={`mt-4 md:mt-0 ${index % 2 === 1 ? 'md:text-right' : ''}`}>
                                        <h3 className="font-headline text-2xl font-bold">{step.title}</h3>
                                        <p className="mt-2 text-muted-foreground">{step.description}</p>
                                        <Card className="mt-4 bg-card/50 border-primary/20 text-left">
                                            <CardContent className="p-4 space-y-2">
                                                {step.details.map((detail, i) => (
                                                    <p key={i} className="text-sm font-mono text-muted-foreground">
                                                        <span className="text-primary/70 mr-2">&rarr;</span>{detail}
                                                    </p>
                                                ))}
                                            </CardContent>
                                        </Card>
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
