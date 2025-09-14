import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: 'What is Horizon Labs?',
        a: 'Horizon Labs is an enterprise-grade AI platform that helps you design, build, and deploy production applications faster and more securely. It provides a suite of tools including AI-assisted development, backend-as-a-service, and automated DevOps.',
      },
      {
        q: 'Who is this platform for?',
        a: 'Our platform is designed for enterprise development teams, startups, and individual developers who want to accelerate their workflow, reduce code liability, and build high-quality applications without compromising on security or scalability.',
      },
    ]
  },
  {
    category: "Technical",
    questions: [
      {
        q: 'How does the AI code generation work?',
        a: 'You provide a prompt in natural language describing your requirements, and our AI, powered by our custom-trained models, generates the code. All generated code is designed to be secure, efficient, and readable, following industry best practices.',
      },
      {
        q: 'Can I use my own infrastructure?',
        a: 'Yes, while we offer a fully managed solution, you can also deploy the generated applications to your own infrastructure. We provide Terraform scripts and deployment guides for major cloud providers.',
      },
      {
        q: 'What languages and frameworks are supported?',
        a: 'Horizon Labs currently supports generating applications with Next.js (React) and SvelteKit. Our BaaS can be integrated with any frontend framework via REST or GraphQL APIs.',
      },
    ]
  },
  {
    category: "Use Cases",
    questions: [
        {
            q: 'How has EchoLife used Horizon Labs?',
            a: 'EchoLife, a healthcare startup, used Horizon Labs to build their patient management platform. They leveraged our BaaS for secure data storage and used the AI assistant to generate HIPAA-compliant frontend components, reducing their development time by 40%.',
        },
        {
            q: 'What about Astraea in the fintech sector?',
            a: 'Astraea, a fintech company, utilized our platform to develop a new fraud detection system. The DevSecOps and SRE features were critical for meeting stringent regulatory requirements, and our code generation capabilities helped them iterate on complex algorithms quickly.',
        }
    ]
  },
  {
    category: "Security & Compliance",
    questions: [
      {
        q: 'How does Horizon Labs ensure security?',
        a: 'Security is at the core of our platform. We integrate security scanning (DevSecOps), data encryption, and role-based access control into every stage of the development lifecycle. Our AI is trained on secure coding practices to minimize vulnerabilities.',
      },
      {
        q: 'Is the platform compliant with regulations like GDPR and CCPA?',
        a: 'Yes, we are fully compliant with GDPR and CCPA. We provide tools for data anonymization, consent management, and data retention policies to help you meet your compliance obligations.',
      }
    ]
  }
];

export default function FAQPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
            <div className="mx-auto max-w-4xl">
                <div className="text-center">
                    <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                        Frequently Asked Questions
                    </h1>
                    <p className="mt-6 text-lg text-muted-foreground">
                        Find answers to common questions about Horizon Labs. If you can't find what you're looking for, feel free to contact us.
                    </p>
                </div>
                <div className="mt-16 space-y-12">
                  {faqs.map((category) => (
                    <div key={category.category}>
                      <h2 className="font-headline text-2xl font-bold text-foreground mb-6">{category.category}</h2>
                      <Accordion type="single" collapsible className="w-full">
                        {category.questions.map((faq, index) => (
                          <AccordionItem value={`faq-${category.category}-${index}`} key={faq.q}>
                            <AccordionTrigger className="text-left font-headline text-lg">
                              {faq.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-base text-muted-foreground">
                              {faq.a}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  ))}
                </div>
            </div>
        </div>
    );
}
