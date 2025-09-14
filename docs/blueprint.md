# **App Name**: Horizon Labs Platform

## Core Features:

- Demo Booking Automation: Integrate a calendar UI (e.g., Calendly) to allow users to book demos, triggering automated confirmation emails to the user and alerts to specified email addresses.
- "Horizon Labs" Product Modal: Implement a persistent header button that opens a modal showcasing a product overview, demo video, "Request Pilot" form, and a "Built with" badge. Include a mock AI prompt simulation tool within the modal.
- Code Generation Demo: Create an interactive sandbox page where users can input prompts and receive mock "generated code" snippets via a simulated server API. Log prompts and responses for auditing.
- RAG/Provenance Demo: Develop a UI to demonstrate how AI-generated answers are cited, showcasing the "provenance" feature using dummy documentation.
- Documentation Generation: Automatically generate a documentation folder from Markdown files and an open API spec (Swagger UI), including a step-by-step "Get Started" guide.
- Lead Capture and CRM Integration: Capture lead information through contact forms and push the data to a GitHub Actions job or server webhook for storage in a private, encrypted GitHub repository. Forward the data to a CRM via API, and set up confirmation and follow-up sequence templates.
- GitHub Repository Scaffolding: Enable users to input a repository name and automatically generate a GitHub repository with a skeleton application (React + Next.js or SvelteKit), CI (GitHub Actions), deploy config (Vercel), and a README file.

## Style Guidelines:

- Primary color: Deep navy (#0B2140) to convey stability and sophistication.
- Background color: Light gray (#F7FAFC) to provide a clean, neutral backdrop.
- Accent color: Electric teal (#00C2B3) for CTAs and interactive elements.
- Headings: 'Inter', a sans-serif font, to provide a clean, modern feel for headlines.
- Body: 'Roboto', a sans-serif font, ensures readability and a clean aesthetic for main content.
- Use a set of minimalist icons that align with the modern, enterprise aesthetic. Icons should be simple, clear, and monochromatic, with the electric teal accent color (#00C2B3) used selectively for emphasis.
- Maintain a modern, minimal layout with ample whitespace to ensure a clean and professional aesthetic, inspired by kis.ai.