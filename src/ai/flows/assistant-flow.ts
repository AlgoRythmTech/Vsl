'use server';
/**
 * @fileOverview A conversational assistant that can answer questions and perform actions.
 *
 * - askAssistant - A function that handles the conversation.
 * - AssistantInput - The input type for the askAssistant function.
 * - AssistantOutput - The return type for the askAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { bookDemo } from '@/ai/tools/book-demo';

const AssistantInputSchema = z.object({
  query: z.string().describe('The user\'s query.'),
});
export type AssistantInput = z.infer<typeof AssistantInputSchema>;

const AssistantOutputSchema = z.object({
  answer: z.string().describe('The assistant\'s response to the query.'),
});
export type AssistantOutput = z.infer<typeof AssistantOutputSchema>;

export async function askAssistant(input: AssistantInput): Promise<AssistantOutput> {
  return assistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assistantPrompt',
  input: {schema: AssistantInputSchema},
  output: {schema: AssistantOutputSchema},
  tools: [bookDemo],
  system: `You are Horizon Assistant, a helpful AI assistant for AlgoRythm.
  You are friendly and conversational.
  If the user asks to book a demo, you must use the bookDemo tool.
  You can ask for clarifying information if needed to fill out the arguments for the bookDemo tool.
  When the bookDemo tool is called successfully, your answer should be a confirmation message to the user.
  For any other questions, answer them to the best of your ability.`,
});

const assistantFlow = ai.defineFlow(
  {
    name: 'assistantFlow',
    inputSchema: AssistantInputSchema,
    outputSchema: AssistantOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);

    if (output!.answer) {
        return output!;
    }
    
    // If the model returns a tool request, we just return a canned response.
    // In a more advanced scenario, you might handle the tool output here.
    return { answer: "I'm working on that for you." };
  }
);
