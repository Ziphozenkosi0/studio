'use server';
/**
 * @fileOverview Explains a complex topic in a way that a 5-year-old can understand.
 *
 * - explainLikeIm5 - A function that simplifies explanations of complex topics.
 * - ExplainLikeIm5Input - The input type for the explainLikeIm5 function.
 * - ExplainLikeIm5Output - The return type for the explainLikeIm5 function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainLikeIm5InputSchema = z.object({
  topic: z.string().describe('The complex topic to be explained.'),
});
export type ExplainLikeIm5Input = z.infer<typeof ExplainLikeIm5InputSchema>;

const ExplainLikeIm5OutputSchema = z.object({
  explanation: z.string().describe('The simplified explanation of the topic.'),
});
export type ExplainLikeIm5Output = z.infer<typeof ExplainLikeIm5OutputSchema>;

export async function explainLikeIm5(input: ExplainLikeIm5Input): Promise<ExplainLikeIm5Output> {
  return explainLikeIm5Flow(input);
}

const prompt = ai.definePrompt({
  name: 'explainLikeIm5Prompt',
  input: {schema: ExplainLikeIm5InputSchema},
  output: {schema: ExplainLikeIm5OutputSchema},
  prompt: `Explain the following topic like I am 5 years old:\n\nTopic: {{{topic}}}`,
});

const explainLikeIm5Flow = ai.defineFlow(
  {
    name: 'explainLikeIm5Flow',
    inputSchema: ExplainLikeIm5InputSchema,
    outputSchema: ExplainLikeIm5OutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
