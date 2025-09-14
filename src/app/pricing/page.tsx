import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="bg-gray-50 py-24 sm:py-32 dark:bg-black">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-base font-semibold leading-7 text-accent font-headline">Pricing</p>
          <h1 className="mt-2 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Plans for Every Stage of Your Journey
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Whether you're a solo developer or a global enterprise, we have a plan that fits your needs. Contact us for more details.
          </p>
           <div className="mt-10">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/contact">Contact Sales</Link>
              </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
