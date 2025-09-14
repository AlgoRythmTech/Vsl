import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Developer',
    id: 'tier-developer',
    href: '#',
    price: { monthly: 'Free' },
    description: 'For individuals and small teams getting started with AI-powered development.',
    features: [
      '1 User',
      'AI code generation (limited)',
      'Intelligent Workspace',
      'Community support',
    ],
    mostPopular: false,
    cta: 'Start for free'
  },
  {
    name: 'Pilot',
    id: 'tier-pilot',
    href: '#',
    price: { monthly: 'Custom' },
    description: 'For teams looking to validate a use case and pilot the platform.',
    features: [
      'Up to 10 users',
      'Full platform access',
      'BaaS & API generation',
      'Dedicated support',
      'Onboarding assistance',
    ],
    mostPopular: true,
    cta: 'Request a Pilot'
  },
  {
    name: 'Enterprise',
    id: 'tier-enterprise',
    href: '#',
    price: { monthly: 'Custom' },
    description: 'For large organizations requiring advanced security, scalability, and support.',
    features: [
      'Unlimited users',
      'Advanced security & compliance',
      'VPC deployment & on-prem options',
      'SLA & 24/7 priority support',
      'Custom model fine-tuning',
    ],
    mostPopular: false,
    cta: 'Contact Sales'
  },
];

export default function PricingPage() {
  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-base font-semibold leading-7 text-accent font-headline">Pricing</p>
          <h1 className="mt-2 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Plans for Every Stage of Your Journey
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Whether you're a solo developer or a global enterprise, we have a plan that fits your needs.
          </p>
        </div>
        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {tiers.map((tier, tierIdx) => (
            <div
              key={tier.id}
              className={cn(
                tier.mostPopular ? 'lg:z-10 lg:rounded-b-none' : 'lg:mt-8',
                tierIdx === 0 ? 'lg:rounded-r-none' : '',
                tierIdx === tiers.length - 1 ? 'lg:rounded-l-none' : '',
                'flex flex-col justify-between rounded-3xl bg-card p-8 ring-1 ring-border xl:p-10'
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-x-4">
                  <h3 id={tier.id} className="font-headline text-lg font-semibold leading-8 text-foreground">
                    {tier.name}
                  </h3>
                  {tier.mostPopular ? (
                    <p className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-semibold leading-5 text-accent">
                      Most popular
                    </p>
                  ) : null}
                </div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{tier.description}</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-foreground">{tier.price.monthly}</span>
                </p>
                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-muted-foreground">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-x-3">
                      <Check className="h-6 w-5 flex-none text-accent" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={tier.href}
                aria-describedby={tier.id}
                className={cn(
                  buttonVariants({ size: 'lg', variant: tier.mostPopular ? 'default' : 'outline' }),
                  'mt-8 w-full',
                   tier.mostPopular ? 'bg-accent text-accent-foreground hover:bg-accent/90' : ''
                )}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
