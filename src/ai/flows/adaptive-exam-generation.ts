'use server';

/**
 * @fileOverview AI-powered exam generator that tailors practice exams to specific topics and difficulty levels.
 *
 * - generateAdaptiveExam - A function that generates a practice exam based on user-specified topics and difficulty.
 * - AdaptiveExamGenerationInput - The input type for the generateAdaptiveExam function.
 * - AdaptiveExamGenerationOutput - The return type for the generateAdaptiveExam function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveExamGenerationInputSchema = z.object({
  topics: z
    .array(z.string())
    .describe('List of topics to include in the exam.'),
  difficultyLevel: z
    .enum(['easy', 'medium', 'hard'])
    .describe('The difficulty level of the exam.'),
  numberOfQuestions: z
    .number()
    .int()
    .positive()
    .describe('The number of questions to generate for the exam.'),
});
export type AdaptiveExamGenerationInput = z.infer<
  typeof AdaptiveExamGenerationInputSchema
>;

const AdaptiveExamGenerationOutputSchema = z.object({
  examQuestions: z.array(z.string()).describe('The generated exam questions.'),
});
export type AdaptiveExamGenerationOutput = z.infer<
  typeof AdaptiveExamGenerationOutputSchema
>;

export async function generateAdaptiveExam(
  input: AdaptiveExamGenerationInput
): Promise<AdaptiveExamGenerationOutput> {
  return adaptiveExamGenerationFlow(input);
}

const adaptiveExamGenerationPrompt = ai.definePrompt({
  name: 'adaptiveExamGenerationPrompt',
  input: {schema: AdaptiveExamGenerationInputSchema},
  output: {schema: AdaptiveExamGenerationOutputSchema},
  prompt: `You are an expert exam generator. Generate an exam with the specified number of questions, covering the following topics: {{{topics}}}. The difficulty level should be: {{{difficultyLevel}}}.

      Each question should be challenging and appropriate for the given difficulty level. Return only the questions, one question per array element. Make sure each question can be answered with a short text response.

      Number of questions: {{{numberOfQuestions}}}

      Example output:
      [
        "Question 1: ...",
        "Question 2: ...",
        "Question 3: ..."
      ]
      `,
});

const adaptiveExamGenerationFlow = ai.defineFlow(
  {
    name: 'adaptiveExamGenerationFlow',
    inputSchema: AdaptiveExamGenerationInputSchema,
    outputSchema: AdaptiveExamGenerationOutputSchema,
  },
  async input => {
    const {output} = await adaptiveExamGenerationPrompt(input);
    return output!;
  }
);
