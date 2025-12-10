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
import {z} from 'genkit';

const EvaluateAnswerSheetInputSchema = z.object({
  answerSheetUrl: z
    .string()
    .url()
    .describe(
      'A public URL to a photo of a handwritten answer sheet. The image may have been compressed to save space.'
    ),
  studentName: z.string().describe('The name of the student who took the test.'),
  courseName: z.string().describe('The name of the course for the answer sheet.'),
});

export type EvaluateAnswerSheetInput = z.infer<typeof EvaluateAnswerSheetInputSchema>;

export const QuestionEvaluationSchema = z.object({
  question: z.string().describe("The question being evaluated."),
  extractedAnswer: z.string().describe("The student's answer to this question, as extracted from the sheet."),
  aiFeedback: z.string().describe("The AI's specific feedback for this answer."),
  score: z.number().describe("The score awarded for this answer."),
  maxScore: z.number().describe("The maximum possible score for this question.")
});
export type QuestionEvaluation = z.infer<typeof QuestionEvaluationSchema>;


const EvaluateAnswerSheetOutputSchema = z.object({
  studentName: z.string().describe('The name of the student who took the test.'),
  courseName: z.string().describe('The name of the course for the answer sheet.'),
  overallGrade: z.string().describe('The final, overall grade for the entire answer sheet (e.g., A-, B+, C).'),
  questionBreakdown: z.array(QuestionEvaluationSchema).describe("A detailed, question-by-question breakdown of the evaluation.")
});

export type EvaluateAnswerSheetOutput = z.infer<typeof EvaluateAnswerSheetOutputSchema>;


export async function evaluateAnswerSheet(input: EvaluateAnswerSheetInput) {
  const {stream} = evaluateAnswerSheetFlow(input);
  return stream;
}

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

const evaluateAnswerSheetFlow = ai.defineFlow(
  {
    name: 'evaluateAnswerSheetFlow',
    inputSchema: EvaluateAnswerSheetInputSchema,
    outputSchema: EvaluateAnswerSheetOutputSchema,
    stream: {
      schema: QuestionEvaluationSchema
    }
  },
  async (input, streamingCallback) => {
    const {output} = await evaluateAnswerSheetPrompt(input, {
        stream: async (chunk) => {
            if (chunk.questionBreakdown) {
              const lastItem = chunk.questionBreakdown[chunk.questionBreakdown.length - 1];
              if (lastItem) {
                streamingCallback(lastItem);
              }
            }
        }
    });

    return output!;
  }
);
