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
    const response = await prompt(input);

    if (!response) {
      return { answer: "Sorry, I had trouble getting a response from the model. Please check your API key and try again." };
    }

    const toolRequest = response.toolRequest();

    if (toolRequest) {
      const toolResponse = await toolRequest.run();
      
      if (toolResponse?.output?.message) {
        return { answer: toolResponse.output.message };
      }
      
      return { answer: "I tried to perform an action, but something went wrong. Please try again." };
    }

    const answer = response.text();
    if (answer) {
      return { answer };
    }
    
    return { answer: "Sorry, I'm having trouble understanding. Could you please rephrase your request?" };
  }
);
