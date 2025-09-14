'use server';
/**
 * @fileOverview Defines a tool for booking a demo.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const bookDemo = ai.defineTool(
  {
    name: 'bookDemo',
    description: 'Books a product demo for a potential customer.',
    inputSchema: z.object({
      firstName: z.string().describe('The first name of the person requesting the demo.'),
      lastName: z.string().describe('The last name of the person requesting the demo.'),
      email: z.string().email().describe('The work email of the person.'),
      organization: z.string().describe('The organization the person belongs to.'),
      useCase: z.string().describe('A brief description of what they are hoping to build or their use case.'),
    }),
    outputSchema: z.object({
        success: z.boolean(),
        message: z.string(),
    }),
  },
  async (input) => {
    console.log(`Booking demo for: ${input.firstName} ${input.lastName} from ${input.organization}`);
    console.log(`Email: ${input.email}`);
    console.log(`Use Case: ${input.useCase}`);

    // In a real application, you would integrate with a calendar or CRM API here.
    // For now, we'll just simulate a successful booking.
    
    return {
        success: true,
        message: `Successfully booked a demo for ${input.firstName} ${input.lastName}. Our team will be in touch via ${input.email} shortly.`,
    };
  }
);
