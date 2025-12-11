'use server';

/**
 * @fileOverview Evaluates handwritten answer sheets using AI.
 *
 * - evaluateAnswerSheet - A function that handles the evaluation of a handwritten answer sheet.
 * - EvaluateAnswerSheetInput - The input type for the evaluateAnswerSheet function.
 * - QuestionEvaluation - The type for a single question's evaluation.
 * - EvaluateAnswerSheetOutput - The return type for the evaluateAnswerSheet function.
 */

import {ai} from '@/ai/genkit';
import { EvaluateAnswerSheetInputSchema, EvaluateAnswerSheetOutputSchema, QuestionEvaluationSchema } from '@/ai/schemas';
import type { EvaluateAnswerSheetInput, EvaluateAnswerSheetOutput } from '@/ai/schemas';

const evaluateAnswerSheetPrompt = ai.definePrompt({
  name: 'evaluateAnswerSheetPrompt',
  input: {schema: EvaluateAnswerSheetInputSchema},
  output: {schema: EvaluateAnswerSheetOutputSchema},
  prompt: `You are an expert teacher evaluating a student's handwritten answer sheet.

  Your task is to perform a detailed, question-by-question evaluation. For each question you can identify on the answer sheet:
  1.  State the question.
  2.  Extract the student's answer for that question from the provided image.
  3.  Provide specific, constructive AI feedback on the student's answer.
  4.  Assign a score for that question. Assume a max score of 10 for each question unless otherwise specified.
  
  After evaluating all questions, calculate an overall grade for the entire sheet.

  The provided image may be of lower quality due to compression; do your best to interpret the handwriting.

  Student Name: {{{studentName}}}
  Course Name: {{{courseName}}}
  Answer Sheet: {{media url=answerSheetUrl}}

  Return a structured response with the student's name, course name, overall grade, and the detailed question-by-question breakdown.`,
});

export const evaluateAnswerSheet = ai.defineFlow(
  {
    name: 'evaluateAnswerSheetFlow',
    inputSchema: EvaluateAnswerSheetInputSchema,
    outputSchema: EvaluateAnswerSheetOutputSchema,
    stream: {
      schema: QuestionEvaluationSchema
    }
  },
  async (input, streamingCallback) => {
    
    const { stream, response } = await ai.generate({
      prompt: evaluateAnswerSheetPrompt.prompt,
      input: input,
      model: 'googleai/gemini-2.5-flash',
      output: {
        schema: evaluateAnswerSheetPrompt.output.schema,
      },
      stream: {
        schema: QuestionEvaluationSchema
      }
    });

    // Handle streaming chunks
    for await (const chunk of stream) {
      streamingCallback(chunk);
    }

    // Wait for the final response and return it
    const finalResponse = await response;
    return finalResponse.output!;
  }
);
