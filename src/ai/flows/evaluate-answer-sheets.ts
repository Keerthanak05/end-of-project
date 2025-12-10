'use server';

/**
 * @fileOverview Evaluates handwritten answer sheets using AI.
 *
 * - evaluateAnswerSheet - A function that handles the evaluation of a handwritten answer sheet.
 * - EvaluateAnswerSheetInput - The input type for the evaluateAnswerSheet function.
 * - EvaluateAnswerSheetOutput - The return type for the evaluateAnswerSheet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EvaluateAnswerSheetInputSchema = z.object({
  answerSheetDataUri: z
    .string()
    .describe(
      "A photo of a handwritten answer sheet, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. The image may have been compressed to save space."
    ),
  studentName: z.string().describe('The name of the student who took the test.'),
  courseName: z.string().describe('The name of the course for the answer sheet.'),
});

export type EvaluateAnswerSheetInput = z.infer<typeof EvaluateAnswerSheetInputSchema>;

const EvaluateAnswerSheetOutputSchema = z.object({
  studentName: z.string().describe('The name of the student who took the test.'),
  courseName: z.string().describe('The name of the course for the answer sheet.'),
  evaluation: z.string().describe('The evaluation of the answer sheet.'),
  grade: z.string().describe('The grade for the answer sheet.'),
});

export type EvaluateAnswerSheetOutput = z.infer<typeof EvaluateAnswerSheetOutputSchema>;

export async function evaluateAnswerSheet(input: EvaluateAnswerSheetInput): Promise<EvaluateAnswerSheetOutput> {
  return evaluateAnswerSheetFlow(input);
}

const evaluateAnswerSheetPrompt = ai.definePrompt({
  name: 'evaluateAnswerSheetPrompt',
  input: {schema: EvaluateAnswerSheetInputSchema},
  output: {schema: EvaluateAnswerSheetOutputSchema},
  prompt: `You are an expert teacher evaluating student answer sheets.

  Evaluate the answer sheet based on the content provided. Provide a detailed evaluation of the student's work, and assign a grade. The provided image may be of lower quality due to compression; do your best to interpret the handwriting.

  Student Name: {{{studentName}}}
  Course Name: {{{courseName}}}
  Answer Sheet: {{media url=answerSheetDataUri}}

  Ensure that the evaluation and grade are accurate and fair. Return the student name, course name, evaluation, and grade in the output.`,
});

const evaluateAnswerSheetFlow = ai.defineFlow(
  {
    name: 'evaluateAnswerSheetFlow',
    inputSchema: EvaluateAnswerSheetInputSchema,
    outputSchema: EvaluateAnswerSheetOutputSchema,
  },
  async input => {
    const {output} = await evaluateAnswerSheetPrompt(input);
    return output!;
  }
);
