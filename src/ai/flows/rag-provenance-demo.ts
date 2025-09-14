'use server';

/**
 * @fileOverview Demonstrates how AI-generated answers are cited with provenance using dummy docs.
 *
 * - ragProvenanceDemo - A function that returns the AI-generated answer with citations.
 * - RagProvenanceDemoInput - The input type for the ragProvenanceDemo function.
 * - RagProvenanceDemoOutput - The return type for the ragProvenanceDemo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RagProvenanceDemoInputSchema = z.object({
  query: z.string().describe('The query to answer using RAG and provenance.'),
});
export type RagProvenanceDemoInput = z.infer<typeof RagProvenanceDemoInputSchema>;

const RagProvenanceDemoOutputSchema = z.object({
  answer: z.string().describe('The answer to the query.'),
  citations: z.array(z.string()).describe('Citations for the answer.'),
});
export type RagProvenanceDemoOutput = z.infer<typeof RagProvenanceDemoOutputSchema>;

export async function ragProvenanceDemo(input: RagProvenanceDemoInput): Promise<RagProvenanceDemoOutput> {
  return ragProvenanceDemoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'ragProvenanceDemoPrompt',
  input: {schema: RagProvenanceDemoInputSchema},
  output: {schema: RagProvenanceDemoOutputSchema},
  prompt: `You are a helpful AI assistant that answers questions based on the provided documents.
  You must cite your sources.

  Documents:
  {{#each documents}}
  Source: {{{this.source}}}
  Content: {{{this.content}}}
  {{/each}}

  Question: {{{query}}}`,
});

const ragProvenanceDemoFlow = ai.defineFlow(
  {
    name: 'ragProvenanceDemoFlow',
    inputSchema: RagProvenanceDemoInputSchema,
    outputSchema: RagProvenanceDemoOutputSchema,
  },
  async input => {
    // Dummy documents for demonstration purposes.
    const documents = [
      {source: 'Document 1', content: 'Horizon Labs is the R&D engine of AlgoRythm Tech.'},
      {
        source: 'Document 2',
        content:
          'AlgoRythm Tech specializes in training and fine-tuning foundation models and scalable GPU/TPU infrastructure.',
      },
      {source: 'Document 3', content: 'We build intelligent agents powered by our models.'},
    ];

    const {output} = await prompt({...input, documents});
    return output!;
  }
);
