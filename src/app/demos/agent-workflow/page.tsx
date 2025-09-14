
export default function AgentWorkflowPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="text-center max-w-3xl mx-auto">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Agent Workflow Simulation
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">
                    This animation demonstrates how an AI agent tackles a multi-step task. Here, the agent is asked to "Book a meeting and send a summary email." It defines the goal, creates a plan, executes the steps, and verifies the outcome.
                </p>
            </div>

            <div className="mt-12 max-w-4xl mx-auto">
                <div className="aspect-video w-full overflow-hidden rounded-lg border bg-muted shadow-lg">
                    <video
                        className="w-full h-full object-contain"
                        autoPlay
                        loop
                        muted
                        playsInline
                        width="1920"
                        height="1080"
                    >
                        <source src="/agent-workflow-simulation.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>
        </div>
    );
}
