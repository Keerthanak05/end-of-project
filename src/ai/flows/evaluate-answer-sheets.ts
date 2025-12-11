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
import type { EvaluateAnswerSheetInput } from '@/ai/schemas';

const evaluateAnswerSheetPrompt = ai.definePrompt({
  name: 'evaluateAnswerSheetPrompt',
  input: {schema: EvaluateAnswerSheetInputSchema},
  output: {schema: EvaluateAnswerSheetOutputSchema},
  prompt: `You are an expert teacher evaluating a student's handwritten answer sheet.

  Your task is to perform a detailed, question-by-question evaluation.
  
  {{#if questionPaperUrl}}
  Use the following question paper to identify the questions.
  Question Paper: {{media url=questionPaperUrl}}
  {{/if}}

  {{#if answerKeyUrl}}
  Use the following reference answer key as the ground truth for correct answers and scoring.
  Reference Answer Key: {{media url=answerKeyUrl}}
  {{/if}}

  For each question you can identify on the answer sheet:
  1.  State the question (from the question paper if provided).
  2.  Extract the student's answer for that question from the provided image.
  3.  Provide specific, constructive AI feedback on the student's answer, comparing it against the reference answer key if provided.
  4.  Assign a score for that question based on the answer key. If no key is provided, assume a max score of 10 for each question.
  
  After evaluating all questions, calculate an overall grade for the entire sheet.

  The provided images may be of lower quality due to compression; do your best to interpret the handwriting.

  Student Name: {{{studentName}}}
  Course Name: {{{courseName}}}
  Answer Sheet: {{media url=answerSheetUrl}}

  Return a structured response with the student's name, course name, overall grade, and the detailed question-by-question breakdown.`,
});

export async function evaluateAnswerSheet(input: EvaluateAnswerSheetInput) {
    return await ai.generate({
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
}
